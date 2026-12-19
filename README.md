# Duocode
basically Unicode but emojically hsrelos

Unicode: boring symbols. Duocode: (for some reason) so quirky.

## Use it

Add one line to the `<head>` of any page:

```html
<script src="https://edgarm2015.github.io/Duocode/duocode.js" data-auto></script>
```

Every emoji and Duocode code on the page becomes Duocode art, including text added later. Try it on `demo.html`.

## Codes

| Code | Does | Example |
| --- | --- | --- |
| `D+` | emoji | `D+70` ☕ |
| `D-` | symbol | `D-07` ✅ |
| `D#` | chess move rating | `D#09` ?? blunder |
| `D!` | chess piece | `D!02` ♕ white queen |
| `D~` | animated | `D~02` wiggling 😂, `D~49` 👀 looking left and right |
| `D*` | giant | `D*20` huge 🔥 |
| `D=a+b` | combo, half and half | `D=02+20` 😂🔥 |
| `D"text"` | glossy Duocode font | `D"hello!"` |
| `:name:` | by name | `:pord:` |

Blocks: `D+01`–`D+99` and `D+300` and up: everyday emojis (D+73 sea & phone batch) · `D+100` Duocode exclusives (D+100 is pord, the secret third temperature; D+137 is pord triple banana split hot dog sauce; D+138 is flappy mozzarella sticks; D+139 is dumb phone; D+140 is angeldevil) · `D+200` food · `D-01` symbols · `D!01` chess pieces (white then black: king, queen, rook, bishop, knight, pawn) · `D#01` chess moves: brilliant, great, best, excellent, good, book, inaccuracy, mistake, blunder, miss, checkmate, forced, plus the fan-made blorne (D#13, so bad it breaks the physics of chess, purple with the curly symbol) and spectacular (D#14).

## Mix and match

Add `~` (animated) and/or `*` (giant) after any block sign: `D!~03` sliding rook, `D!~05` knight hopping in an L, `D#*09` giant blunder, `D-~07` animated check, `D!~*02` giant animated queen.

## Duocode font

- Glossy letters: write `D"any text"`. Covers A–Z, 0–9 and £ § [ ] € ° × = ? ! @ # $ % & * ( ) + - / < > { } ~ ^ : ; , . _ | ' " ÷
- Normal font: `font-family: Duocode;` in CSS on any page that loads duocode.js.
- Install it on your computer: download [`font/Duocode-Regular.otf`](font/Duocode-Regular.otf).

## For games and apps

```js
element.innerHTML = Duocode.toHTML("gg D+02");
Duocode.render(element);
```

Add `data-duocode-skip` to any element you want left alone.
