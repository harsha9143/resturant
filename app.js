document.addEventListener("DOMContentLoaded", initialize);

function initialize() {
  axios
    .get(
      "https://crudcrud.com/api/dfa502a625e94989bfc9a9946daf056b/resturantOrders"
    )
    .then((res) => {
      res.data.forEach((item) => {
        display(item);
      });
    })
    .catch((err) => {
      console.log(err);
    });
}

function handleOnSubmit(event) {
  event.preventDefault();

  const price = event.target.price.value;
  const dishName = event.target.dish.value;
  const tableNumber = event.target.table.value;

  const obj = {
    price,
    dishName,
    tableNumber,
  };

  axios
    .post(
      `https://crudcrud.com/api/dfa502a625e94989bfc9a9946daf056b/resturantOrders`,
      obj
    )
    .then((res) => {
      window.location.reload();
    })
    .catch((err) => console.log(err));
}

function display(data) {
  const ul = document.getElementById(data.tableNumber);

  const li = document.createElement("li");
  li.setAttribute("class", "list-group-item item");
  li.textContent = `${data.price} - ${data.tableNumber} - ${data.dishName}`;

  const del = document.createElement("button");
  del.textContent = "Delete order";
  del.setAttribute("class", "btn btn-danger");

  li.appendChild(del);
  ul.appendChild(li);

  del.addEventListener("click", () => deleteItem(li, data));
}

function deleteItem(li, data) {
  li.remove();

  axios
    .delete(
      `https://crudcrud.com/api/dfa502a625e94989bfc9a9946daf056b/resturantOrders/${data._id}`
    )
    .then((res) => {
      console.log(res);
    })
    .catch((err) => {
      console.log(err);
    });
}
