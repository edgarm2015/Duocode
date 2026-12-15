# Duocode
basically Unicode but emojically hsrelos

Unicode: boring symbols. Duocode: (for some reason) so quirky.

## Use it

Add one line to the `<head>` of any page:

```html
<script src="https://cdn.jsdelivr.net/gh/edgarm2015/Duocode@main/duocode.js" data-auto></script>
```

Every emoji and Duocode code on the page becomes Duocode art, including text added later. Try it on `demo.html`.

## Codes

| Code | Does | Example |
| --- | --- | --- |
| `D+` | emoji | `D+70` ☕ |
| `D-` | symbol | `D-07` ✅ |
| `D#` | chess move rating | `D#09` ?? blunder |
| `D~` | animated | `D~02` wiggling 😂, `D~49` 👀 looking left and right |
| `D*` | giant | `D*20` huge 🔥 |
| `D=a+b` | combo, half and half | `D=02+20` 😂🔥 |
| `:name:` | by name | `:pord:` |

Blocks: `D+01` everyday emojis · `D+100` Duocode exclusives (D+100 is pord, the secret third temperature; D+137 is pord triple banana split hot dog sauce) · `D+200` food · `D-01` symbols · `D#01` chess moves: brilliant, great, best, excellent, good, book, inaccuracy, mistake, blunder, miss, checkmate, forced, plus the fan-made blorne (D#13, so bad it breaks the physics of chess, purple with the curly symbol) and spectacular (D#14).

## For games and apps

```js
element.innerHTML = Duocode.toHTML("gg D+02");
Duocode.render(element);
```

Add `data-duocode-skip` to any element you want left alone.
