let totalAmount = 0;

  function addExpense() {
    let expenseName = document.getElementById('expense').value;
    let amount = document.getElementById('amount').value;

    if(expenseName === "" || amount === "") {
      alert("Please enter both expense and amount!");
      return;
    }

    amount = parseFloat(amount);

    let table = document.getElementById('expenseTable');
    let row = table.insertRow();
    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);

    cell1.innerText = expenseName;
    cell2.innerText = amount.toFixed(2);

    totalAmount += amount;
    document.getElementById('total').innerText = "Total: " + totalAmount.toFixed(2);

    document.getElementById('expense').value = "";
    document.getElementById('amount').value = "";
  }