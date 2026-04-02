const STORAGE_KEY = "finance-dashboard-state-v1";
const THEME_KEY = "finance-dashboard-theme-v1";

const expenseCategories = [
  "Housing",
  "Groceries",
  "Dining",
  "Transport",
  "Utilities",
  "Subscriptions",
  "Shopping",
  "Healthcare",
  "Travel",
];

const incomeCategories = ["Salary", "Freelance", "Investments", "Refund"];

const sampleTransactions = [
  {
    id: "txn-001",
    date: "2026-01-03",
    description: "January salary",
    category: "Salary",
    type: "income",
    amount: 145000,
  },
  {
    id: "txn-002",
    date: "2026-01-06",
    description: "Apartment rent",
    category: "Housing",
    type: "expense",
    amount: 36000,
  },
  {
    id: "txn-003",
    date: "2026-01-11",
    description: "Team dinner",
    category: "Dining",
    type: "expense",
    amount: 4200,
  },
  {
    id: "txn-004",
    date: "2026-01-14",
    description: "Metro card top-up",
    category: "Transport",
    type: "expense",
    amount: 2400,
  },
  {
    id: "txn-005",
    date: "2026-02-02",
    description: "February salary",
    category: "Salary",
    type: "income",
    amount: 145000,
  },
  {
    id: "txn-006",
    date: "2026-02-05",
    description: "Apartment rent",
    category: "Housing",
    type: "expense",
    amount: 36000,
  },
  {
    id: "txn-007",
    date: "2026-02-12",
    description: "Design side project",
    category: "Freelance",
    type: "income",
    amount: 22000,
  },
  {
    id: "txn-008",
    date: "2026-02-18",
    description: "Weekend groceries",
    category: "Groceries",
    type: "expense",
    amount: 8300,
  },
  {
    id: "txn-009",
    date: "2026-03-02",
    description: "March salary",
    category: "Salary",
    type: "income",
    amount: 145000,
  },
  {
    id: "txn-010",
    date: "2026-03-04",
    description: "Flight to Bengaluru",
    category: "Travel",
    type: "expense",
    amount: 18500,
  },
  {
    id: "txn-011",
    date: "2026-03-08",
    description: "Quarterly health check",
    category: "Healthcare",
    type: "expense",
    amount: 6400,
  },
  {
    id: "txn-012",
    date: "2026-03-15",
    description: "Streaming bundle",
    category: "Subscriptions",
    type: "expense",
    amount: 1399,
  },
  {
    id: "txn-013",
    date: "2026-03-20",
    description: "Equity dividend",
    category: "Investments",
    type: "income",
    amount: 8900,
  },
  {
    id: "txn-014",
    date: "2026-04-01",
    description: "April salary",
    category: "Salary",
    type: "income",
    amount: 145000,
  },
  {
    id: "txn-015",
    date: "2026-04-03",
    description: "Apartment rent",
    category: "Housing",
    type: "expense",
    amount: 38000,
  },
  {
    id: "txn-016",
    date: "2026-04-07",
    description: "Client workshop",
    category: "Freelance",
    type: "income",
    amount: 18000,
  },
  {
    id: "txn-017",
    date: "2026-04-11",
    description: "Home groceries",
    category: "Groceries",
    type: "expense",
    amount: 9200,
  },
  {
    id: "txn-018",
    date: "2026-04-14",
    description: "Utility bill",
    category: "Utilities",
    type: "expense",
    amount: 5100,
  },
];

const state = loadState();

const refs = {
  roleSelect: document.querySelector("#roleSelect"),
  themeToggle: document.querySelector("#themeToggle"),
  resetDataButton: document.querySelector("#resetDataButton"),
  summaryCards: document.querySelector("#summaryCards"),
  scopeLabel: document.querySelector("#scopeLabel"),
  trendChart: document.querySelector("#trendChart"),
  breakdownChart: document.querySelector("#breakdownChart"),
  insightsList: document.querySelector("#insightsList"),
  searchInput: document.querySelector("#searchInput"),
  typeFilter: document.querySelector("#typeFilter"),
  categoryFilter: document.querySelector("#categoryFilter"),
  monthFilter: document.querySelector("#monthFilter"),
  sortSelect: document.querySelector("#sortSelect"),
  roleHint: document.querySelector("#roleHint"),
  clearFiltersButton: document.querySelector("#clearFiltersButton"),
  exportButton: document.querySelector("#exportButton"),
  addTransactionButton: document.querySelector("#addTransactionButton"),
  transactionsBody: document.querySelector("#transactionsBody"),
  modal: document.querySelector("#transactionModal"),
  modalTitle: document.querySelector("#modalTitle"),
  closeModalButton: document.querySelector("#closeModalButton"),
  cancelButton: document.querySelector("#cancelButton"),
  transactionForm: document.querySelector("#transactionForm"),
  transactionId: document.querySelector("#transactionId"),
  descriptionInput: document.querySelector("#descriptionInput"),
  amountInput: document.querySelector("#amountInput"),
  dateInput: document.querySelector("#dateInput"),
  modalTypeSelect: document.querySelector("#modalTypeSelect"),
  modalCategorySelect: document.querySelector("#modalCategorySelect"),
};

initialize();

function initialize() {
  bindEvents();
  syncControlValues();
  render();
  applyTheme();
}

function loadState() {
  const saved = safeParse(localStorage.getItem(STORAGE_KEY));
  return {
    role: saved?.role === "admin" ? "admin" : "viewer",
    filters: {
      search: saved?.filters?.search ?? "",
      type: saved?.filters?.type ?? "all",
      category: saved?.filters?.category ?? "all",
      month: saved?.filters?.month ?? "all",
      sort: saved?.filters?.sort ?? "date-desc",
    },
    transactions: sanitizeTransactions(saved?.transactions?.length ? saved.transactions : sampleTransactions),
    theme: localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light",
  };
}

function sanitizeTransactions(items) {
  return items
    .filter(Boolean)
    .map((item) => ({
      id: item.id || createId(),
      date: item.date,
      description: item.description,
      category: item.category,
      type: item.type === "income" ? "income" : "expense",
      amount: Number(item.amount),
    }))
    .filter((item) => item.date && item.description && item.category && item.amount > 0);
}

function safeParse(value) {
  try {
    return JSON.parse(value);
  } catch (error) {
    return null;
  }
}

function persistState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      role: state.role,
      filters: state.filters,
      transactions: state.transactions,
    }),
  );
  localStorage.setItem(THEME_KEY, state.theme);
}

function bindEvents() {
  refs.roleSelect.addEventListener("change", (event) => {
    state.role = event.target.value;
    persistState();
    render();
  });

  refs.themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    persistState();
    applyTheme();
  });

  refs.resetDataButton.addEventListener("click", () => {
    state.transactions = sanitizeTransactions(sampleTransactions);
    state.filters = { search: "", type: "all", category: "all", month: "all", sort: "date-desc" };
    persistState();
    syncControlValues();
    render();
  });

  refs.searchInput.addEventListener("input", (event) => {
    state.filters.search = event.target.value;
    persistState();
    renderTransactions();
  });

  refs.typeFilter.addEventListener("change", (event) => {
    state.filters.type = event.target.value;
    persistState();
    if (state.filters.category !== "all" && !getCategoryOptions().includes(state.filters.category)) {
      state.filters.category = "all";
      refs.categoryFilter.value = "all";
    }
    render();
  });

  refs.categoryFilter.addEventListener("change", (event) => {
    state.filters.category = event.target.value;
    persistState();
    render();
  });

  refs.monthFilter.addEventListener("change", (event) => {
    state.filters.month = event.target.value;
    persistState();
    render();
  });

  refs.sortSelect.addEventListener("change", (event) => {
    state.filters.sort = event.target.value;
    persistState();
    renderTransactions();
  });

  refs.clearFiltersButton.addEventListener("click", () => {
    state.filters = { search: "", type: "all", category: "all", month: "all", sort: "date-desc" };
    persistState();
    syncControlValues();
    render();
  });

  refs.exportButton.addEventListener("click", exportToCsv);

  refs.addTransactionButton.addEventListener("click", () => {
    if (state.role !== "admin") {
      return;
    }
    openModal();
  });

  refs.closeModalButton.addEventListener("click", closeModal);
  refs.cancelButton.addEventListener("click", closeModal);

  refs.modal.addEventListener("click", (event) => {
    const card = refs.modal.querySelector(".modal-card");
    if (!card.contains(event.target)) {
      closeModal();
    }
  });

  refs.modalTypeSelect.addEventListener("change", () => {
    populateModalCategoryOptions(refs.modalTypeSelect.value, refs.modalCategorySelect.value);
  });

  refs.transactionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.role !== "admin") {
      closeModal();
      return;
    }

    const payload = {
      id: refs.transactionId.value || createId(),
      description: refs.descriptionInput.value.trim(),
      amount: Number(refs.amountInput.value),
      date: refs.dateInput.value,
      type: refs.modalTypeSelect.value,
      category: refs.modalCategorySelect.value,
    };

    if (!payload.description || !payload.date || !payload.category || payload.amount <= 0) {
      return;
    }

    const existingIndex = state.transactions.findIndex((item) => item.id === payload.id);
    if (existingIndex >= 0) {
      state.transactions.splice(existingIndex, 1, payload);
    } else {
      state.transactions.unshift(payload);
    }

    state.transactions = sanitizeTransactions(state.transactions);
    persistState();
    closeModal();
    render();
  });

  refs.transactionsBody.addEventListener("click", (event) => {
    const editButton = event.target.closest("[data-edit-id]");
    const resetButton = event.target.closest("[data-reset-demo]");

    if (resetButton) {
      state.transactions = sanitizeTransactions(sampleTransactions);
      state.filters = { search: "", type: "all", category: "all", month: "all", sort: "date-desc" };
      persistState();
      syncControlValues();
      render();
      return;
    }

    if (!editButton || state.role !== "admin") {
      return;
    }

    const transaction = state.transactions.find((item) => item.id === editButton.dataset.editId);
    if (transaction) {
      openModal(transaction);
    }
  });
}

function syncControlValues() {
  refs.roleSelect.value = state.role;
  refs.searchInput.value = state.filters.search;
  refs.typeFilter.value = state.filters.type;
  refs.sortSelect.value = state.filters.sort;
}

function applyTheme() {
  document.body.dataset.theme = state.theme;
  refs.themeToggle.textContent = state.theme === "dark" ? "Switch to light" : "Switch to dark";
}

function render() {
  populateFilterOptions();
  syncControlValues();
  renderSummary();
  renderTrendChart();
  renderBreakdownChart();
  renderInsights();
  renderTransactions();
  refs.addTransactionButton.hidden = state.role !== "admin";
  refs.roleHint.textContent =
    state.role === "admin"
      ? "Admin mode is active. You can add or edit transactions."
      : "Viewer mode is active. Data is visible, but editing is disabled.";
}

function renderSummary() {
  const scopedTransactions = getScopedTransactions();
  const { incomeTotal, expenseTotal, netTotal } = summarizeTransactions(scopedTransactions);
  const savingsRate = incomeTotal ? Math.max(0, ((incomeTotal - expenseTotal) / incomeTotal) * 100) : 0;
  const monthlySeries = getMonthlySeries(state.transactions);
  const comparison = getComparison(monthlySeries, state.filters.month);

  refs.scopeLabel.textContent = getScopeLabel(scopedTransactions.length);

  const cards = [
    {
      label: "Total balance",
      value: formatCurrency(netTotal),
      note: comparison
        ? `${comparison.netDelta >= 0 ? "Up" : "Down"} ${formatCurrency(Math.abs(comparison.netDelta))} vs previous month`
        : "No previous month to compare",
    },
    {
      label: "Income",
      value: formatCurrency(incomeTotal),
      note: `${scopedTransactions.filter((item) => item.type === "income").length} income entries in scope`,
    },
    {
      label: "Expenses",
      value: formatCurrency(expenseTotal),
      note: `${scopedTransactions.filter((item) => item.type === "expense").length} expense entries in scope`,
    },
    {
      label: "Savings rate",
      value: `${Math.round(savingsRate)}%`,
      note: incomeTotal ? `You kept ${formatCurrency(incomeTotal - expenseTotal)} after spending` : "Add income to calculate savings",
    },
  ];

  refs.summaryCards.innerHTML = cards
    .map(
      (card) => `
        <article class="summary-card">
          <h3>${card.label}</h3>
          <div class="summary-value">${card.value}</div>
          <p class="summary-note">${card.note}</p>
        </article>
      `,
    )
    .join("");
}

function renderTrendChart() {
  const series = getMonthlySeries(getScopedTransactions());

  if (!series.length) {
    refs.trendChart.innerHTML = `
      <div class="chart-empty">
        <div>
          <strong>No trend data</strong>
          <p>Adjust the filters or restore the demo dataset to see balance movement over time.</p>
        </div>
      </div>
    `;
    return;
  }

  const width = 560;
  const height = 280;
  const padding = 30;
  const values = series.map((item) => item.net);
  const min = Math.min(...values, 0);
  const max = Math.max(...values, 0);
  const range = max - min || 1;
  const stepX = series.length === 1 ? 0 : (width - padding * 2) / (series.length - 1);

  const points = series
    .map((item, index) => {
      const x = series.length === 1 ? width / 2 : padding + stepX * index;
      const y = height - padding - ((item.net - min) / range) * (height - padding * 2);
      return { ...item, x, y };
    });

  const polyline = points.map((point) => `${point.x},${point.y}`).join(" ");
  const firstX = points[0]?.x ?? padding;
  const lastX = points[points.length - 1]?.x ?? width - padding;
  const area = [`${firstX},${height - padding}`, ...points.map((point) => `${point.x},${point.y}`), `${lastX},${height - padding}`].join(" ");
  const axisY = height - padding - ((0 - min) / range) * (height - padding * 2);

  refs.trendChart.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" class="trend-svg" role="img" aria-label="Monthly balance movement chart">
      <defs>
        <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(15, 118, 110, 0.42)"></stop>
          <stop offset="100%" stop-color="rgba(15, 118, 110, 0.02)"></stop>
        </linearGradient>
      </defs>
      <line x1="${padding}" y1="${axisY}" x2="${width - padding}" y2="${axisY}" stroke="rgba(127, 139, 157, 0.34)" stroke-dasharray="4 6"></line>
      <polygon fill="url(#trendFill)" stroke="none" points="${area}"></polygon>
      <polyline fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" points="${polyline}"></polyline>
      ${points
        .map(
          (point) => `
            <circle cx="${point.x}" cy="${point.y}" r="6" fill="var(--panel)"></circle>
            <circle cx="${point.x}" cy="${point.y}" r="3.5" fill="var(--accent)"></circle>
            <text x="${point.x}" y="${height - 6}" text-anchor="middle" font-size="12" fill="var(--muted)">${point.label}</text>
          `,
        )
        .join("")}
      <text x="${padding}" y="16" font-size="12" fill="var(--muted)">High ${formatShortCurrency(max)}</text>
      <text x="${padding}" y="${height - 12}" font-size="12" fill="var(--muted)">Low ${formatShortCurrency(min)}</text>
    </svg>
  `;
}

function renderBreakdownChart() {
  const expenses = getScopedTransactions().filter((item) => item.type === "expense");
  const totals = aggregateByCategory(expenses);

  if (!totals.length) {
    refs.breakdownChart.innerHTML = `
      <div class="chart-empty">
        <div>
          <strong>No expense breakdown</strong>
          <p>Add an expense or broaden the filters to inspect category-level spending.</p>
        </div>
      </div>
    `;
    return;
  }

  const totalValue = totals.reduce((sum, item) => sum + item.total, 0);
  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  let offsetCursor = 0;

  const colors = ["#0f766e", "#d46144", "#d19a2a", "#3273dc", "#a855f7", "#ec4899"];

  const rings = totals
    .map((item, index) => {
      const dash = (item.total / totalValue) * circumference;
      const ring = `
        <circle
          cx="90"
          cy="90"
          r="${radius}"
          fill="none"
          stroke="${colors[index % colors.length]}"
          stroke-width="18"
          stroke-linecap="round"
          stroke-dasharray="${dash} ${circumference - dash}"
          stroke-dashoffset="${-offsetCursor}"
          transform="rotate(-90 90 90)"
        ></circle>
      `;
      offsetCursor += dash;
      return { ring, color: colors[index % colors.length], ...item };
    });

  refs.breakdownChart.innerHTML = `
    <div class="breakdown-layout">
      <svg viewBox="0 0 180 180" class="donut-svg" role="img" aria-label="Expense breakdown donut chart">
        <circle cx="90" cy="90" r="${radius}" fill="none" stroke="rgba(127, 139, 157, 0.14)" stroke-width="18"></circle>
        ${rings.map((item) => item.ring).join("")}
        <text x="90" y="82" text-anchor="middle" font-size="14" fill="var(--muted)">Expenses</text>
        <text x="90" y="104" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text)">${formatShortCurrency(totalValue)}</text>
      </svg>
      <div class="chart-legend">
        ${rings
          .map(
            (item) => `
              <div class="legend-row">
                <span class="legend-swatch" style="background:${item.color}"></span>
                <div>
                  <div class="legend-label">${item.category}</div>
                  <div class="bar-track">
                    <div class="bar-fill" style="width:${((item.total / totalValue) * 100).toFixed(1)}%;background:${item.color}"></div>
                  </div>
                </div>
                <strong>${formatCurrency(item.total)}</strong>
              </div>
            `,
          )
          .join("")}
      </div>
    </div>
  `;
}

function renderInsights() {
  const scopedTransactions = getScopedTransactions();
  const expenses = scopedTransactions.filter((item) => item.type === "expense");
  const categoryTotals = aggregateByCategory(expenses);
  const monthlySeries = getMonthlySeries(state.transactions);
  const comparison = getComparison(monthlySeries, state.filters.month);
  const topCategory = categoryTotals[0];
  const { incomeTotal, expenseTotal } = summarizeTransactions(scopedTransactions);
  const burnRate = incomeTotal ? Math.round((expenseTotal / incomeTotal) * 100) : null;

  const insightCards = [
    {
      title: "Highest spending category",
      body: topCategory
        ? `${topCategory.category} leads with ${formatCurrency(topCategory.total)}, accounting for ${Math.round((topCategory.total / expenseTotal) * 100)}% of the visible expenses.`
        : "No expense data is available for the current view.",
    },
    {
      title: "Monthly comparison",
      body: comparison
        ? `Compared with ${comparison.previousLabel}, ${comparison.currentLabel} is ${comparison.expenseDelta >= 0 ? "higher" : "lower"} by ${formatCurrency(Math.abs(comparison.expenseDelta))} in spending.`
        : "Add more than one month of activity to unlock a period-over-period comparison.",
    },
    {
      title: "Useful observation",
      body:
        burnRate === null
          ? "This view does not include income, so savings efficiency cannot be calculated yet."
          : burnRate <= 70
            ? `Spending is using ${burnRate}% of incoming cash in this scope, which leaves healthy room for savings or investing.`
            : `Spending is using ${burnRate}% of incoming cash in this scope, so this month is running tighter than usual.`,
    },
  ];

  refs.insightsList.innerHTML = insightCards
    .map(
      (item) => `
        <article class="insight-card">
          <h4>${item.title}</h4>
          <p>${item.body}</p>
        </article>
      `,
    )
    .join("");
}

function renderTransactions() {
  const transactions = getVisibleTransactions();

  if (!transactions.length) {
    refs.transactionsBody.innerHTML = `
      <tr>
        <td colspan="6">
          <div class="empty-state">
            <div>
              <strong>No transactions match the current filters.</strong>
              <p>Clear the filters, change the search term, or restore the demo dataset.</p>
              <button class="ghost-button" type="button" data-reset-demo>Restore demo data</button>
            </div>
          </div>
        </td>
      </tr>
    `;
    return;
  }

  refs.transactionsBody.innerHTML = transactions
    .map(
      (transaction, index) => `
        <tr class="transaction-row" style="animation-delay:${index * 40}ms">
          <td data-label="Date">${formatDate(transaction.date)}</td>
          <td data-label="Description" class="description-cell">
            <strong>${transaction.description}</strong>
            <span>${getMonthLabel(transaction.date)}</span>
          </td>
          <td data-label="Category">
            ${transaction.category}
            <span class="transaction-meta">${transaction.type === "income" ? "Cash in" : "Cash out"}</span>
          </td>
          <td data-label="Type">
            <span class="type-pill ${transaction.type === "income" ? "type-income" : "type-expense"}">
              ${capitalize(transaction.type)}
            </span>
          </td>
          <td data-label="Amount" class="${transaction.type === "income" ? "amount-positive" : "amount-negative"}">
            ${transaction.type === "income" ? "+" : "-"}${formatCurrency(transaction.amount)}
          </td>
          <td data-label="Actions" class="actions-cell">
            ${
              state.role === "admin"
                ? `<button class="action-button" type="button" data-edit-id="${transaction.id}">Edit</button>`
                : `<span class="transaction-meta">Read only</span>`
            }
          </td>
        </tr>
      `,
    )
    .join("");
}

function getScopedTransactions() {
  return state.transactions.filter((item) => {
    const matchesType = state.filters.type === "all" || item.type === state.filters.type;
    const matchesCategory = state.filters.category === "all" || item.category === state.filters.category;
    const matchesMonth = state.filters.month === "all" || item.date.slice(0, 7) === state.filters.month;
    return matchesType && matchesCategory && matchesMonth;
  });
}

function getVisibleTransactions() {
  const query = state.filters.search.trim().toLowerCase();

  const filtered = getScopedTransactions().filter((item) => {
    if (!query) {
      return true;
    }
    return [
      item.description,
      item.category,
      item.type,
      String(item.amount),
      formatDate(item.date),
    ]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });

  return filtered.sort(sorters[state.filters.sort] || sorters["date-desc"]);
}

const sorters = {
  "date-desc": (left, right) => right.date.localeCompare(left.date),
  "date-asc": (left, right) => left.date.localeCompare(right.date),
  "amount-desc": (left, right) => right.amount - left.amount,
  "amount-asc": (left, right) => left.amount - right.amount,
};

function summarizeTransactions(items) {
  return items.reduce(
    (summary, item) => {
      if (item.type === "income") {
        summary.incomeTotal += item.amount;
      } else {
        summary.expenseTotal += item.amount;
      }
      summary.netTotal = summary.incomeTotal - summary.expenseTotal;
      return summary;
    },
    { incomeTotal: 0, expenseTotal: 0, netTotal: 0 },
  );
}

function aggregateByCategory(items) {
  const totals = new Map();
  items.forEach((item) => {
    totals.set(item.category, (totals.get(item.category) || 0) + item.amount);
  });
  return [...totals.entries()]
    .map(([category, total]) => ({ category, total }))
    .sort((left, right) => right.total - left.total)
    .slice(0, 6);
}

function getMonthlySeries(items) {
  const monthMap = new Map();

  items.forEach((item) => {
    const monthKey = item.date.slice(0, 7);
    const current = monthMap.get(monthKey) || { income: 0, expense: 0 };
    current[item.type] += item.amount;
    monthMap.set(monthKey, current);
  });

  return [...monthMap.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([month, totals]) => ({
      month,
      label: new Date(`${month}-01`).toLocaleDateString("en-IN", { month: "short" }),
      income: totals.income,
      expense: totals.expense,
      net: totals.income - totals.expense,
    }));
}

function getComparison(series, selectedMonth) {
  if (!series.length) {
    return null;
  }

  const currentIndex = selectedMonth === "all"
    ? series.length - 1
    : series.findIndex((item) => item.month === selectedMonth);

  if (currentIndex <= 0) {
    return null;
  }

  const current = series[currentIndex];
  const previous = series[currentIndex - 1];

  return {
    currentLabel: current.label,
    previousLabel: previous.label,
    netDelta: current.net - previous.net,
    expenseDelta: current.expense - previous.expense,
  };
}

function getScopeLabel(count) {
  const parts = [];
  if (state.filters.month !== "all") {
    parts.push(getMonthLabel(`${state.filters.month}-01`));
  }
  if (state.filters.type !== "all") {
    parts.push(capitalize(state.filters.type));
  }
  if (state.filters.category !== "all") {
    parts.push(state.filters.category);
  }
  const label = parts.length ? parts.join(" / ") : "All activity";
  return `${label} • ${count} transaction${count === 1 ? "" : "s"}`;
}

function populateFilterOptions() {
  const categoryOptions = getCategoryOptions();
  const monthOptions = [...new Set(state.transactions.map((item) => item.date.slice(0, 7)))]
    .sort()
    .reverse();

  if (!categoryOptions.includes(state.filters.category)) {
    state.filters.category = "all";
  }

  if (!monthOptions.includes(state.filters.month)) {
    state.filters.month = "all";
  }

  refs.categoryFilter.innerHTML = [
    `<option value="all">All categories</option>`,
    ...categoryOptions.map((option) => `<option value="${option}">${option}</option>`),
  ].join("");

  refs.monthFilter.innerHTML = [
    `<option value="all">All months</option>`,
    ...monthOptions.map(
      (month) => `<option value="${month}">${getMonthLabel(`${month}-01`)}</option>`,
    ),
  ].join("");

  refs.categoryFilter.value = categoryOptions.includes(state.filters.category) ? state.filters.category : "all";
  refs.monthFilter.value = monthOptions.includes(state.filters.month) ? state.filters.month : "all";
}

function getCategoryOptions() {
  const categories = state.transactions
    .filter((item) => state.filters.type === "all" || item.type === state.filters.type)
    .map((item) => item.category);
  return [...new Set(categories)].sort((left, right) => left.localeCompare(right));
}

function openModal(transaction) {
  refs.modalTitle.textContent = transaction ? "Edit transaction" : "Add transaction";
  refs.transactionId.value = transaction?.id || "";
  refs.descriptionInput.value = transaction?.description || "";
  refs.amountInput.value = transaction?.amount || "";
  refs.dateInput.value = transaction?.date || new Date().toISOString().slice(0, 10);
  refs.modalTypeSelect.value = transaction?.type || "expense";
  populateModalCategoryOptions(refs.modalTypeSelect.value, transaction?.category);
  refs.modal.showModal();
}

function populateModalCategoryOptions(type, selectedValue) {
  const categories = type === "income" ? incomeCategories : expenseCategories;
  refs.modalCategorySelect.innerHTML = categories
    .map((category) => `<option value="${category}">${category}</option>`)
    .join("");
  refs.modalCategorySelect.value = selectedValue && categories.includes(selectedValue) ? selectedValue : categories[0];
}

function closeModal() {
  refs.transactionForm.reset();
  if (refs.modal.open) {
    refs.modal.close();
  }
  populateModalCategoryOptions("expense");
}

function exportToCsv() {
  const rows = getVisibleTransactions();
  const header = ["Date", "Description", "Category", "Type", "Amount"];
  const content = rows.map((item) => [item.date, item.description, item.category, item.type, item.amount]);
  const csv = [header, ...content]
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "finance-dashboard-transactions.csv";
  anchor.click();
  URL.revokeObjectURL(url);
}

function createId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `txn-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatShortCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getMonthLabel(value) {
  return new Date(value).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
}

function capitalize(value) {
  return `${value[0].toUpperCase()}${value.slice(1)}`;
}
