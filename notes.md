Getting videos from Channel (https://www.cda.pl/malpa737/folder/50678789)

```js
[
  ...document
    .querySelector(".thumb-wrapper-just")
    .querySelectorAll(".caption-label"),
].map((el) => ({ url: el.querySelector("a").href, title: el.innerText }));
```

Potem kliknięcie następnej strony
