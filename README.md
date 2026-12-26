# Starter

The smallest complete extension for Pterodactyl v2: one page on every server, in seven languages, to copy and build your own from.

![The page of Starter on a server](art/page.webp)

## What you get

- A page in the menu of every server that greets it by its name.
- A button that writes a line into the activity log of the server, so that you see how it is done.
- One right, "Open the page", which the owner of a server can give to others.
- An example for asking other services safely: `php/Outside.php` takes only complete https addresses and never leads back into the owner's own
  network. The page does not use it.

Seven languages: English, Arabic (from right to left), German, French, Spanish, Russian, Chinese.

## Every feature in pictures

### Greet the server and write a line into its activity log

The page says the name of the server. The button writes one line into the activity log and says so: the picture at the top shows the page just after it.

### In Arabic

![The same page in Arabic, from right to left](art/arabic.webp)

## Install

You need Pterodactyl v2.

**In the panel.** Download the `.pteroext` file of the [newest release](https://github.com/byteprinthq/starter/releases/latest). In the admin area open **Extensions**, press **Install**,
choose the file and tick **Enable after install**. For an update do the same with the newer file; the panel asks before it replaces the old one.

**With one line.** [byp](https://github.com/byteprinthq/byteprint) is our free tool for the machine the panel runs on. It installs, updates and takes back:

    byp install https://github.com/byteprinthq/starter

## Settings

None.

## Rights

| Right | What it allows |
|---|---|
| `ext.starter.view` | Open the page and press its button |

The owner of a server and administrators may always. Others need the right, under Users on the server.

## With Plans

With the extension [Plans](https://github.com/byteprinthq/plans) you decide on which eggs Starter is there; closed, its page is refused. Without Plans nothing
changes. `plans.json` says for which games an extension is made, `src/plans.ts` hides the entry, and `php/Allowed.php` is there for limits of your own; Starter
has none.

## What leaves your panel

Nothing.

## Limits

It is an example. On a panel people use, it does nothing for them.

## Remove it

    byp remove starter

It keeps nothing of its own. Lines it wrote into the activity log stay there.

## Make it yours

1. Copy the folder and replace `starter` and `Starter` everywhere: `extension.json`, the namespace in `php/`, the routes, the words, the names of the styles.
2. Run `byp dev`. It builds, installs on your test panel and does so again after every change.
3. Write your words in `resources/lang/en/ui.php`, then in the other six languages.
4. Put your own picture into `art/`.

Settings: name them in English in the code, and write their words into `resources/lang/<language>/settings.php`. The page Byteprint shows them in the
language of the reader:

```php
return [
    'days' => [
        'label' => 'Days to keep',
        'help' => 'Older ones are removed.',
        'options' => [
            '30' => 'A month',
        ],
    ],
];
```

Routes: `php/OwnRoutes.php` leaves them out while nobody asks for them. The panel goes through all its routes again for every extension it starts, so
with many extensions this is what makes its pages quick or slow. Register yours inside `if (OwnRoutes::needed($this->id()))`, and nowhere build
an address with `route()` from them; `url()` always works.

## Made by Zrzur

This is part of [Byteprint](https://github.com/byteprinthq), a volunteer project by [Zrzur](https://zrzur.com), the open-source group chat for friends and communities.
Questions and wishes: the issues here, or the [Zrzur server](https://zrzur.cc/zrzur).

Licence: MIT. Copyright (c) 2026 [Zrzur](https://zrzur.com). The extensions you build from it are yours.
