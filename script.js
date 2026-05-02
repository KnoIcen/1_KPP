/**
 * prompt для логіну; якщо Admin — prompt для пароля.
 * Вкладені if, перевірки '' та null (Esc).
 */

function runLoginCheck() {
  const login = prompt("Логін?");

  if (login === null || login === "") {
    alert("Скасовано");
  } else {
    if (login === "Admin") {
      const password = prompt("Пароль?");
      if (password === "Господар") {
        alert("Ласкаво просимо!");
      } else {
        if (password === null || password === "") {
          alert("Скасовано");
        } else {
          alert("Неправильний пароль");
        }
      }
    } else {
      alert("Я вас не знаю");
    }
  }
}

document.getElementById("run").addEventListener("click", runLoginCheck);
