//  Seleciona os elementos do formulário
const form = document.querySelector('form');
const amount = document.getElementById('amount');
const expense = document.getElementById('expense');
const category = document.getElementById('category');

// Seleciona os elementos da lista
const expenseList = document.querySelector('ul');
const expensesQuantity = document.querySelector('aside header p span');
const expensesTotal = document.querySelector('aside header h2');

// Captura o evento de input para formatar o valor
amount.oninput = () => {
    // Obtém o valor atual do input e remove os caracteres não numéricos
    let value = amount.value.replace(/\D/g, '');

    // Transforma o valor em centavos (exemplo: 150/100 =  1.50 que é equilavente a R$ 1,50)
    value = Number(value) / 100;

    // Atualiza o valor do input
    amount.value = formatCurrencyBRL(value);
}

function formatCurrencyBRL(value) {
    // Formata o valor no padrão BRL (Real Brasileiro)
    value = value.toLocaleString('pt-BR', {
        style: "currency",
        currency: "BRL"
    })
    // Retorna o valor formatado
    return value
}

// Captura o evento de submit do formulário para obter os valores
form.onsubmit = (event) => {
    // Evita o envio do formulário
    event.preventDefault();

    // Cria um objeto com os dados do formulário
    const newExpense = {
        id: new Date().getTime(),
        expense: expense.value,
        category_id: category.value,
        category_name: category.options[category.selectedIndex].text,
        amount: amount.value,
        created_at: new Date(),
    }

    //  Chama a função que irá adicionar o item na lista
    expenseAdd(newExpense);
}

//  Adiciona um novo item na lista.
function expenseAdd(newExpense) {
    try {
        //  Cria o elemento para adicionar o item (li) na lista (ul)
        const expenseItem = document.createElement('li');
        expenseItem.classList.add('expense');

        // Cria o icone da categoria.
        const expenseIcon = document.createElement('img');
        expenseIcon.setAttribute('src', `img/${newExpense.category_id}.svg`);
        expenseIcon.setAttribute('alt', newExpense.category_name);

        // Cria a info da despesa
        const expenseInfo = document.createElement('div');
        expenseInfo.classList.add('expense-info');

        // Cria o nome da despesa
        const expenseName = document.createElement('strong');
        expenseName.textContent = newExpense.expense;

        // Cria a categoria da despesa
        const expenseCategory = document.createElement('span');
        expenseCategory.textContent = newExpense.category_name;

        // Adiciona o nome e a categoria na div das info da despesa
        expenseInfo.append(expenseName, expenseCategory);

        // Cria o valor da despesa
        const expenseAmount = document.createElement('span');
        expenseAmount.classList.add('expense-amount');
        expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount
            .toUpperCase()
            .replace('R$', '')}`;


        // Cria o icone de remover
        const removeIcon = document.createElement('img');
        removeIcon.classList.add('remove-icon');
        removeIcon.setAttribute('src', 'img/remove.svg');
        removeIcon.setAttribute('alt', 'Remover despesa');

        //  Adcionar as informações no item.
        expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon);

        // Adiciona o item na lista
        expenseList.append(expenseItem);

        // Limpa o formulário
        formClear()

        // Atualiza os totais
        updateTotals();


    } catch (error) {
        alert('Ocorreu um erro ao adicionar a despesa');
        console.log(error);
    }
}

// Atualizar os totais.
function updateTotals() {
    try {
        // Recupera todos os itens (li) da lista (ul)
        const items = expenseList.children

        //  Atualiza o total de despesas
        expensesQuantity.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa"}`

        // Variável para incrementar o total
        let total = 0

        // Percorre cada item (li) da lista (ul)
        for (let item = 0; item < items.length; item++) {
            const itemAmount = items[item].querySelector('.expense-amount')

            // Remover caracteres não númericos e substitui a virgula por ponto
            let value = itemAmount.textContent.replace(/[^\d,]/g, '').replace(',', '.')

            // Converte o valor para float
            value = parseFloat(value)

            // Verifica se é um número válido
            if (isNaN(value)) {
                return alert("Não foi possivel identificar o valor da despesa.")
            }

            // Incrementar o valor total
            total += Number(value)
        }

        const symbolBRL = document.createElement('small')
        symbolBRL.textContent = 'R$'

        // Formata o valor e remove o R$ que será exibido pela small com um estilo customizado
        total = formatCurrencyBRL(total).toUpperCase().replace("R$", "")

        // Limpa o conteúdo do elemento
        expensesTotal.innerHTML = ""

        expensesTotal.append(symbolBRL, total)

    } catch (error) {
        alert('Ocorreu um erro ao atualizar os totais');
        console.log(error)
    }
}

// Evento que captura o click nos itens da lista
expenseList.addEventListener('click', (event) => {
    // Verifica se o elemento clicado é o ícone de remover
    if(event.target.classList.contains('remove-icon')) {
        // Obtém a informação do item
        const item = event.target.closest(".expense")

        // Remove o item da lista
        item.remove()
    }
    // Atualiza os totais
    updateTotals()
})

function formClear() {
    // Limpa o formulário
    expense.value = ''
    amount.value = ''
    category.value = ''

    //  Foca o input de nome
    expense.focus()
}