# JavaScript Notes

# Callback:

```js
function hello(callback, x, y) {
  let result = x + y;
  callback(result);
}

function displayConsole(result) {
  console.log(result);
}

function displayPage(result) {
  document.getElementById("myH1").textContent = result;
}

// Usage
hello(displayPage, 1, 2);

###Questions ;
//HTML
# spellcheck ??//true false?


//CSS
outline: 0;