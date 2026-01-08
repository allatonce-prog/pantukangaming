const BudgetModule = (() => {
    const STORAGE_KEY = 'budgetData';
    let budgetData = {
        totalBudget: 0,
        numTravelers: 1,
        expenses: {
            food: 0,
            transport: 0,
            entrance: 0,
            misc: 0
        }
    };

    function init() {
        setupEventListeners();
        resetBudgetData();
        updateDisplay();
    }

    function setupEventListeners() {
        const setBudgetBtn = document.getElementById('setBudgetBtn');
        const addExpenseBtn = document.getElementById('addExpenseBtn');
        const resetBudgetBtn = document.getElementById('resetBudgetBtn');

        if (setBudgetBtn) setBudgetBtn.addEventListener('click', setBudget);
        if (addExpenseBtn) addExpenseBtn.addEventListener('click', addExpense);
        if (resetBudgetBtn) resetBudgetBtn.addEventListener('click', resetBudget);
    }

    function resetBudgetData() {
        budgetData = {
            totalBudget: 0,
            numTravelers: 1,
            expenses: {
                food: 0,
                transport: 0,
                entrance: 0,
                misc: 0
            }
        };
        Storage.remove(STORAGE_KEY);
    }

    function setBudget() {
        const totalBudgetInput = document.getElementById('totalBudget');
        const numTravelersInput = document.getElementById('numTravelers');

        const totalBudget = parseFloat(totalBudgetInput.value);
        const numTravelers = parseInt(numTravelersInput.value);

        if (!totalBudget || totalBudget <= 0) {
            showToast('Please enter a valid budget amount');
            return;
        }

        if (!numTravelers || numTravelers <= 0) {
            showToast('Please enter a valid number of travelers');
            return;
        }

        budgetData.totalBudget = totalBudget;
        budgetData.numTravelers = numTravelers;
        saveBudgetData();
        updateDisplay();
        showToast('Budget set successfully!');
    }

    function addExpense() {
        const foodInput = document.getElementById('foodExpense');
        const transportInput = document.getElementById('transportExpense');
        const entranceInput = document.getElementById('entranceExpense');
        const miscInput = document.getElementById('miscExpense');

        const food = parseFloat(foodInput.value) || 0;
        const transport = parseFloat(transportInput.value) || 0;
        const entrance = parseFloat(entranceInput.value) || 0;
        const misc = parseFloat(miscInput.value) || 0;

        if (food === 0 && transport === 0 && entrance === 0 && misc === 0) {
            showToast('Please enter at least one expense');
            return;
        }

        budgetData.expenses.food += food;
        budgetData.expenses.transport += transport;
        budgetData.expenses.entrance += entrance;
        budgetData.expenses.misc += misc;

        foodInput.value = '';
        transportInput.value = '';
        entranceInput.value = '';
        miscInput.value = '';

        saveBudgetData();
        updateDisplay();
        showToast('Expense added successfully!');
    }

    function resetBudget() {
        if (confirm('Are you sure you want to reset all budget data?')) {
            budgetData = {
                totalBudget: 0,
                numTravelers: 1,
                expenses: {
                    food: 0,
                    transport: 0,
                    entrance: 0,
                    misc: 0
                }
            };
            saveBudgetData();
            updateDisplay();
            
            document.getElementById('totalBudget').value = '';
            document.getElementById('numTravelers').value = '1';
            
            showToast('Budget reset successfully!');
        }
    }

    function updateDisplay() {
        const budgetSetup = document.querySelector('.budget-setup');
        const budgetTracker = document.getElementById('budgetTracker');

        if (budgetData.totalBudget > 0) {
            if (budgetSetup) budgetSetup.style.display = 'none';
            if (budgetTracker) budgetTracker.style.display = 'block';
            updateBudgetSummary();
            updateExpenseBreakdown();
        } else {
            if (budgetSetup) budgetSetup.style.display = 'block';
            if (budgetTracker) budgetTracker.style.display = 'none';
        }
    }

    function updateBudgetSummary() {
        const totalSpent = Object.values(budgetData.expenses).reduce((sum, val) => sum + val, 0);
        const remaining = budgetData.totalBudget - totalSpent;
        const perPerson = budgetData.totalBudget / budgetData.numTravelers;
        const percentage = budgetData.totalBudget > 0 ? (totalSpent / budgetData.totalBudget) * 100 : 0;

        // Update display with PHP currency
        const elements = {
            displayTotalBudget: document.getElementById('displayTotalBudget'),
            displaySpent: document.getElementById('displaySpent'),
            displayRemaining: document.getElementById('displayRemaining'),
            displayPerPerson: document.getElementById('displayPerPerson')
        };

        // Set all values with PHP prefix
        if (elements.displayTotalBudget) {
            elements.displayTotalBudget.textContent = 'PHP ' + budgetData.totalBudget.toFixed(2);
        }
        if (elements.displaySpent) {
            elements.displaySpent.textContent = 'PHP ' + totalSpent.toFixed(2);
        }
        if (elements.displayRemaining) {
            elements.displayRemaining.textContent = 'PHP ' + remaining.toFixed(2);
        }
        if (elements.displayPerPerson) {
            elements.displayPerPerson.textContent = 'PHP ' + perPerson.toFixed(2);
        }

        const progressFill = document.getElementById('budgetProgress');
        const budgetPercentage = document.getElementById('budgetPercentage');
        const budgetWarning = document.getElementById('budgetWarning');

        if (progressFill) {
            progressFill.style.width = `${Math.min(percentage, 100)}%`;
            progressFill.className = 'progress-fill';
            
            if (percentage >= 90) {
                progressFill.classList.add('danger');
            } else if (percentage >= 75) {
                progressFill.classList.add('warning');
            }
        }

        if (budgetPercentage) {
            budgetPercentage.textContent = `${percentage.toFixed(1)}%`;
        }

        if (budgetWarning) {
            budgetWarning.style.display = percentage >= 85 ? 'flex' : 'none';
        }
    }

    function updateExpenseBreakdown() {
        const expenseList = document.getElementById('expenseList');
        if (!expenseList) return;

        const expenses = [
            { category: 'Food', amount: budgetData.expenses.food },
            { category: 'Transportation', amount: budgetData.expenses.transport },
            { category: 'Entrance Fees', amount: budgetData.expenses.entrance },
            { category: 'Miscellaneous', amount: budgetData.expenses.misc }
        ].filter(expense => expense.amount > 0);

        if (expenses.length === 0) {
            expenseList.innerHTML = '<div class="empty-state"><p>No expenses added yet</p></div>';
            return;
        }

        expenseList.innerHTML = expenses.map(expense => {
            return '<div class="expense-item">' +
                   '<span class="expense-category">' + expense.category + '</span>' +
                   '<span class="expense-amount">PHP ' + expense.amount.toFixed(2) + '</span>' +
                   '</div>';
        }).join('');
    }

    return {
        init
    };
})();
