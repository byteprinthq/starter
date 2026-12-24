import { Button, Card, httpErrorToHuman, http, PageHeading, ServerContentBlock, Spinner, useCurrentServerRequired } from '@pterodactyl/sdk';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useWords } from './words';

export default function Page() {
    const { uuid } = useCurrentServerRequired().attributes;
    const { t, silent, dir } = useWords();
    const { data, error, isPending, refetch } = useQuery({
        queryKey: ['starter', uuid],
        queryFn: async () => (await http.get<{ name: string }>(`/api/client/servers/${uuid}/extensions/starter`)).data,
    });
    // The example for the activity log: see HelloController.
    const hello = useMutation({ mutationFn: () => http.post(`/api/client/servers/${uuid}/extensions/starter/hello`) });

    // No heading and no buttons without words.
    if (silent) return <ServerContentBlock title=''><Spinner size='large' centered /></ServerContentBlock>;

    return (
        <ServerContentBlock title={t('title')}>
            <div dir={dir}>
                <PageHeading title={t('title')} description={t('about')} />
                <Card className='starter-hello'>
                    {isPending ? (
                        <Spinner />
                    ) : error ? (
                        <div className='starter-problem starter:flex starter:items-center starter:justify-between starter:gap-4'>
                            <p>{httpErrorToHuman(error)}</p>
                            <Button onClick={() => void refetch()}>{t('again')}</Button>
                        </div>
                    ) : (
                        <div className='starter-greeting starter:flex starter:flex-wrap starter:items-center starter:justify-between starter:gap-4'>
                            <p>{t('hello', { name: data.name })}</p>
                            <Button disabled={hello.isPending} onClick={() => hello.mutate()}>
                                {t('write')}
                            </Button>
                            <p className='starter-said starter:w-full' role='status'>
                                {hello.isError ? httpErrorToHuman(hello.error) : hello.isSuccess ? t('written') : ''}
                            </p>
                        </div>
                    )}
                </Card>
            </div>
        </ServerContentBlock>
    );
}
