$(function () {
  const COOKIE_NAME = "ft_todo_list_jq";
  const $listContainer = $("#ft_list");

  function getTodosFromCookie() {
    const cookies = document.cookie ? document.cookie.split("; ") : [];
    for (const cookie of cookies) {
      const eqIndex = cookie.indexOf("=");
      if (eqIndex === -1) continue;
      const name = cookie.slice(0, eqIndex);
      if (name === COOKIE_NAME) {
        const rawValue = cookie.slice(eqIndex + 1);
        try {
          const parsed = JSON.parse(decodeURIComponent(rawValue));
          return Array.isArray(parsed) ? parsed : [];
        } catch {
          return [];
        }
      }
    }
    return [];
  }

  function saveTodosToCookie(todos) {
    const encoded = encodeURIComponent(JSON.stringify(todos));
    const maxAge = 60 * 60 * 24 * 365;
    document.cookie = `${COOKIE_NAME}=${encoded}; max-age=${maxAge}; path=/; SameSite=Lax`;
  }

  function getCurrentTodos() {
    return $listContainer
      .children("div")
      .map(function () {
        return $(this).text();
      })
      .get();
  }

  function createTodoElement(text) {
    const $item = $("<div></div>").text(text);

    $item.on("click", function () {
      const confirmed = confirm("Do you want to remove this to-do item?");
      if (confirmed) {
        $(this).remove();
        saveTodosToCookie(getCurrentTodos());
      }
    });

    return $item;
  }

  function addTodoToTop(text) {
    $listContainer.prepend(createTodoElement(text));
  }

  $("#new-btn").on("click", function () {
    const input = prompt("Enter a new TO DO:");
    if (input === null) return;

    const trimmed = input.trim();
    if (trimmed === "") return;

    addTodoToTop(trimmed);
    saveTodosToCookie(getCurrentTodos());
  });

  const savedTodos = getTodosFromCookie();
  for (let i = savedTodos.length - 1; i >= 0; i--) {
    addTodoToTop(savedTodos[i]);
  }
});
