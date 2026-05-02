// Ottieni il titolo di un post con una Promise.

// Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}

function getPostTitle(id) {
  return fetch(`https://dummyjson.com/posts/${id}`)
    .then((response) => response.json())
    .then((post) => post.title)
    .catch((error) => console.error(error));
}

getPostTitle(1)
  .then((title) => console.log("titolo del post:", title))
  .catch((err) => console.log(err));

// 🎯 Bonus: Ottieni l'intero post con l'autore
// Crea una funzione getPost(id) che recupera l'intero post.
// Concatena una seconda chiamata che aggiunge una proprietà user che contiene i dati dell'autore, recuperati dalla chiamata https://dummyjson.com/users/{post.userId}.

function getPost(id) {
  return fetch(`https://dummyjson.com/posts/${id}`)
    .then((response) => response.json())
    .then((post) => {
      return fetch(`https://dummyjson.com/users/${post.userId}`)
        .then((response) => response.json())
        .then((user) => {
          post.user = user;
          return post;
        });
    });
}

getPost(1)
  .then((post) => console.log(" post:", post))
  .catch((err) => console.log(err));
