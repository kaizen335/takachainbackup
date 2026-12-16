'use strict';

/* Takachain front end

   The contract address, the ABI and every contract call are the same as in the
   first version. What changed: wallet handling, page routing, rendering and
   error messages. */

/* ---------- Config ---------- */

const CONTRACT_ADDRESS = '0x4e993240dd1004d6e5f991ee0017e1C284148FDF';

const FUJI_CHAIN_ID = 43113;
const FUJI_NETWORK = {
    chainId: '0xa869',
    chainName: 'Avalanche Fuji C-Chain',
    nativeCurrency: { name: 'Avalanche', symbol: 'AVAX', decimals: 18 },
    rpcUrls: ['https://api.avax-test.network/ext/bc/C/rpc'],
    blockExplorerUrls: ['https://testnet.snowtrace.io/']
};

/* ---------- Contract ABI (unchanged) ---------- */

const CONTRACT_ABI = [
    // Correct ABI for the smart contract (copy-paste from your compiled artifacts)
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_depositId",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "_weight",
                "type": "uint256"
            }
        ],
        "name": "depositAndVerifyPlastic",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_depositId",
                "type": "uint256"
            }
        ],
        "name": "getDeposit",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "address",
                        "name": "pickerAddress",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "plasticWeight",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "timestamp",
                        "type": "uint256"
                    },
                    {
                        "internalType": "bool",
                        "name": "isVerified",
                        "type": "bool"
                    },
                    {
                        "internalType": "bool",
                        "name": "isPaid",
                        "type": "bool"
                    },
                    {
                        "internalType": "uint256",
                        "name": "paymentAmount",
                        "type": "uint256"
                    },
                    {
                        "internalType": "address",
                        "name": "recyclerVerifier",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "recyclerPayer",
                        "type": "address"
                    }
                ],
                "internalType": "struct Takachain.PlasticDeposit",
                "name": "",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "name": "pickers",
        "outputs": [
            {
                "internalType": "bool",
                "name": "isRegistered",
                "type": "bool"
            },
            {
                "internalType": "string",
                "name": "name",
                "type": "string"
            },
            {
                "internalType": "uint256",
                "name": "totalDepositedWeight",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "totalEarnings",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "name": "recyclers",
        "outputs": [
            {
                "internalType": "bool",
                "name": "isRegistered",
                "type": "bool"
            },
            {
                "internalType": "string",
                "name": "name",
                "type": "string"
            },
            {
                "internalType": "uint256",
                "name": "totalPaid",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "verifiedDepositCount",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getTotalDeposits",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_depositId",
                "type": "uint256"
            }
        ],
        "name": "makePayment",
        "outputs": [],
        "stateMutability": "payable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "nextDepositId",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "plasticDeposits",
        "outputs": [
            {
                "internalType": "address",
                "name": "pickerAddress",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "plasticWeight",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "timestamp",
                "type": "uint256"
            },
            {
                "internalType": "bool",
                "name": "isVerified",
                "type": "bool"
            },
            {
                "internalType": "bool",
                "name": "isPaid",
                "type": "bool"
            },
            {
                "internalType": "uint256",
                "name": "paymentAmount",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "recyclerVerifier",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "recyclerPayer",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "_name",
                "type": "string"
            }
        ],
        "name": "registerPicker",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "_name",
                "type": "string"
            }
        ],
        "name": "registerRecycler",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "requestRecycler",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    // ABI for the RecyclerRequested event
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "address",
                "name": "pickerAddress",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "depositId",
                "type": "uint256"
            }
        ],
        "name": "RecyclerRequested",
        "type": "event"
    }
];


/* ---------- State ---------- */

const $ = (id) => document.getElementById(id);

const PAGES = ['home', 'about-avalanche', 'core-wallet', 'about', 'contact', 'picker-dashboard', 'recycler-dashboard', 'transactions'];
const PAGE_TITLES = {
    'home': 'Takachain | Plastic collection, paid on Avalanche',
    'about-avalanche': 'About Avalanche | Takachain',
    'core-wallet': 'Get started with Core Wallet | Takachain',
    'about': 'About | Takachain',
    'contact': 'Contact | Takachain',
    'picker-dashboard': 'Pickers | Takachain',
    'recycler-dashboard': 'Recyclers | Takachain',
    'transactions': 'Ledger | Takachain'
};
const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000';

let contract = null;
let currentAccount = null;
let isPicker = false;
let isRecycler = false;
let pickerName = '';
let recyclerName = '';
let deposits = [];

/* ---------- Formatting ---------- */

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const short = (address) => `${address.slice(0, 6)}…${address.slice(-4)}`;

function fmt(value, maxDecimals = 4) {
    const n = Number(value);
    if (!isFinite(n)) return String(value);
    return n.toLocaleString(undefined, { maximumFractionDigits: maxDecimals });
}

const fmtTime = (timestamp) => new Date(Number(timestamp) * 1000)
    .toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

const fromGwei = (value) => window.web3.utils.fromWei(String(value), 'gwei');
const fromEther = (value) => window.web3.utils.fromWei(String(value), 'ether');
const isZero = (value) => String(value) === '0';

const weightText = (value) => (isZero(value) ? '—' : `${fmt(fromGwei(value), 3)} g`);
const avaxText = (value) => (isZero(value) ? '—' : `${fmt(fromEther(value), 6)} AVAX`);

/* ---------- Messages, loading, toast ---------- */

let toastTimer = null;

function toast(message) {
    const el = $('toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 4500);
}

function showLoading(label) {
    $('loading-label').textContent = label || 'Waiting for the network…';
    $('loading-indicator').style.display = 'flex';
}

function hideLoading() {
    $('loading-indicator').style.display = 'none';
}

/* type: 'success' shows a short toast; 'error' and 'info' open a dialog. */
function showMessage(message, type = 'info') {
    if (type === 'success') {
        toast(message);
        return;
    }
    const box = $('message-box');
    $('message-title').textContent = type === 'error' ? 'That didn’t work' : 'Note';
    $('message-text').textContent = message;
    box.dataset.type = type;
    box.style.display = 'flex';
    $('message-close-btn').focus();
}

function closeMessage() {
    $('message-box').style.display = 'none';
}

function explain(error, fallback) {
    const text = (error && error.message) || '';
    if (error && (error.code === 4001 || /user (denied|rejected)/i.test(text))) {
        return 'You declined the request in your wallet. Nothing was sent.';
    }
    return fallback;
}

$('message-close-btn').addEventListener('click', closeMessage);
$('message-box').addEventListener('click', (e) => { if (e.target === $('message-box')) closeMessage(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMessage(); });

/* ---------- Pages and routing ---------- */

function currentSlug() {
    const active = document.querySelector('.page-content.active');
    return active ? active.id.replace(/-page$/, '') : null;
}

function showPage(pageId, options = {}) {
    const target = $(pageId);
    if (!target) return;
    const alreadyThere = target.classList.contains('active');

    document.querySelectorAll('.page-content').forEach((page) => {
        page.classList.remove('active');
        page.classList.add('hidden');
    });
    target.classList.remove('hidden');
    target.classList.add('active');

    const slug = pageId.replace(/-page$/, '');
    document.title = PAGE_TITLES[slug] || 'Takachain';
    document.querySelectorAll('.nav-link').forEach((link) => {
        if (link.dataset.page === slug) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    });

    $('site-nav').classList.remove('open');
    $('menu-toggle').setAttribute('aria-expanded', 'false');

    if (!alreadyThere) {
        window.scrollTo(0, 0);
        if (options.focus) {
            const heading = target.querySelector('h1');
            if (heading) {
                heading.setAttribute('tabindex', '-1');
                heading.focus({ preventScroll: true });
            }
        }
    }
}

function route(silent = false) {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'main') {
        $('main').focus();
        return;
    }
    let slug = PAGES.includes(hash) ? hash : 'home';
    if (slug === 'transactions' && !isRecycler) {
        if (!silent) showMessage('The ledger is open to registered recyclers. Register on the Recyclers page first.', 'info');
        slug = currentSlug() || 'home';
    }
    showPage(`${slug}-page`, { focus: !silent });
}

function syncNav() {
    $('transactions-nav-link').style.display = isRecycler ? '' : 'none';
}

window.addEventListener('hashchange', () => route(false));

$('menu-toggle').addEventListener('click', () => {
    const open = $('site-nav').classList.toggle('open');
    $('menu-toggle').setAttribute('aria-expanded', String(open));
});

/* ---------- Wallet ---------- */

function setWalletUI(state) {
    const button = $('connect-wallet-btn');
    const chip = $('connection-status');
    if (state === 'connected') {
        chip.classList.remove('hidden');
        button.classList.add('hidden');
        $('account-display').textContent = short(currentAccount);
        $('account-display').title = currentAccount;
        $('network-display').textContent = 'Fuji testnet';
    } else {
        chip.classList.add('hidden');
        button.classList.remove('hidden');
        button.textContent = state === 'wrong-network' ? 'Switch to Fuji' : 'Connect wallet';
    }
}

async function switchToFuji() {
    try {
        await window.ethereum.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: FUJI_NETWORK.chainId }] });
        return true;
    } catch (error) {
        const code = error && (error.code || (error.data && error.data.originalError && error.data.originalError.code));
        if (code === 4902) {
            try {
                await window.ethereum.request({ method: 'wallet_addEthereumChain', params: [FUJI_NETWORK] });
                return true;
            } catch (addError) {
                return false;
            }
        }
        return false;
    }
}

/* userInitiated is true when the person pressed the wallet button. On page load
   we only reuse a connection they already approved, so no popup greets them. */
async function initializeApp(userInitiated = false) {
    window.web3 = new Web3(window.ethereum);

    const accounts = await window.web3.eth.getAccounts();
    if (accounts.length === 0) {
        setWalletUI('disconnected');
        return false;
    }
    currentAccount = accounts[0];

    const chainId = Number(await window.web3.eth.getChainId());
    if (chainId !== FUJI_CHAIN_ID) {
        const switched = userInitiated ? await switchToFuji() : false;
        if (!switched) {
            setWalletUI('wrong-network');
            if (userInitiated) {
                showMessage('Takachain runs on the Avalanche Fuji testnet. Switch to Fuji in your wallet, then press the button again.', 'error');
            }
            return false;
        }
    }

    contract = new window.web3.eth.Contract(CONTRACT_ABI, CONTRACT_ADDRESS);
    setWalletUI('connected');
    await refreshAll();
    route(true);
    return true;
}

async function connectWallet() {
    if (!window.ethereum) {
        showMessage('No wallet found in this browser. Install Core or MetaMask, then reload the page. The Get started page shows how.', 'error');
        return;
    }
    showLoading('Waiting for your wallet…');
    try {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        const ok = await initializeApp(true);
        if (ok) showMessage('Wallet connected to Avalanche Fuji.', 'success');
    } catch (error) {
        console.error(error);
        showMessage(explain(error, 'Could not connect to your wallet. Try again.'), 'error');
    } finally {
        hideLoading();
    }
}

$('connect-wallet-btn').addEventListener('click', connectWallet);

if (window.ethereum && window.ethereum.on) {
    window.ethereum.on('accountsChanged', () => window.location.reload());
    window.ethereum.on('chainChanged', () => window.location.reload());
}

/* ---------- Loading data ---------- */

function needWallet() {
    showMessage('Connect your wallet first.', 'info');
}

async function loadDeposits() {
    const total = Number(await contract.methods.getTotalDeposits().call());
    const list = new Array(total);
    const BATCH = 20;
    for (let start = 0; start < total; start += BATCH) {
        const end = Math.min(start + BATCH, total);
        const chunk = await Promise.all(
            Array.from({ length: end - start }, (_, k) => contract.methods.plasticDeposits(start + k).call())
        );
        chunk.forEach((deposit, k) => { list[start + k] = deposit; });
    }
    deposits = list;
}

async function refreshAll() {
    if (!contract || !currentAccount) return;
    try {
        await loadDeposits();
        await Promise.all([updatePickerDashboard(), updateRecyclerDashboard()]);
        renderLedger();
        syncNav();
    } catch (error) {
        console.error('Could not refresh data:', error);
        showMessage('Could not load data from the network. Check your connection and reload the page.', 'error');
    }
}

/* ---------- Table rendering ---------- */

const indexed = () => deposits.map((d, i) => ({ d, i })).reverse();

const emptyRow = (cols, text) => `<tr><td class="empty" colspan="${cols}">${esc(text)}</td></tr>`;
const idCell = (i) => `<td data-label="Deposit"><span class="docket-id">#${i}</span></td>`;
const timeCell = (d, label = 'Recorded') => `<td data-label="${label}">${esc(fmtTime(d.timestamp))}</td>`;
const verifiedPill = (v) => (v ? '<span class="pill ok">Verified</span>' : '<span class="pill wait">Not yet</span>');
const paidPill = (v) => (v ? '<span class="pill ok">Paid</span>' : '<span class="pill wait">Unpaid</span>');
const addrHtml = (a) => (!a || a.toLowerCase() === ZERO_ADDRESS
    ? '—'
    : `<span class="addr" title="${esc(a)}">${esc(short(a))}</span>`);

function renderPickerDeposits() {
    const body = $('picker-deposits-table-body');
    const mine = indexed().filter(({ d }) => d.pickerAddress.toLowerCase() === currentAccount.toLowerCase());
    if (mine.length === 0) {
        body.innerHTML = emptyRow(4, 'No deposits yet. Press Request recycler to get your first deposit ID.');
        return;
    }
    body.innerHTML = mine.map(({ d, i }) => `<tr>
        ${idCell(i)}
        <td data-label="Weight">${esc(weightText(d.plasticWeight))}</td>
        ${timeCell(d)}
        <td data-label="Status">${verifiedPill(d.isVerified)}</td>
    </tr>`).join('');
}

function actionCell(d, i) {
    if (!d.isVerified) return `<button type="button" class="btn btn-sm" data-action="verify" data-id="${i}">Verify</button>`;
    if (!d.isPaid) return `<button type="button" class="btn btn-sm" data-action="pay" data-id="${i}">Pay</button>`;
    return '—';
}

function renderOpenDeposits() {
    const body = $('pending-requests-table-body');
    const open = indexed().filter(({ d }) => !d.isVerified || !d.isPaid);
    if (open.length === 0) {
        body.innerHTML = emptyRow(7, 'Nothing waiting. Every deposit so far is verified and paid.');
        return;
    }
    body.innerHTML = open.map(({ d, i }) => `<tr>
        ${idCell(i)}
        <td data-label="Picker">${addrHtml(d.pickerAddress)}</td>
        <td data-label="Weight">${esc(weightText(d.plasticWeight))}</td>
        ${timeCell(d, 'Requested')}
        <td data-label="Verified">${verifiedPill(d.isVerified)}</td>
        <td data-label="Paid">${paidPill(d.isPaid)}</td>
        <td data-label="Next step">${actionCell(d, i)}</td>
    </tr>`).join('');
}

function renderLedger() {
    const body = $('all-transactions-table-body');
    const all = indexed();
    if (all.length === 0) {
        body.innerHTML = emptyRow(9, 'No deposits have been recorded yet.');
        return;
    }
    body.innerHTML = all.map(({ d, i }) => `<tr>
        ${idCell(i)}
        <td data-label="Picker">${addrHtml(d.pickerAddress)}</td>
        <td data-label="Weight">${esc(weightText(d.plasticWeight))}</td>
        ${timeCell(d, 'Deposit time')}
        <td data-label="Verified">${verifiedPill(d.isVerified)}</td>
        <td data-label="Verifier">${addrHtml(d.recyclerVerifier)}</td>
        <td data-label="Paid">${paidPill(d.isPaid)}</td>
        <td data-label="Payer">${addrHtml(d.recyclerPayer)}</td>
        <td data-label="Amount paid">${esc(avaxText(d.paymentAmount))}</td>
    </tr>`).join('');
}

/* ---------- Pickers ---------- */

async function updatePickerDashboard() {
    const picker = await contract.methods.pickers(currentAccount).call();
    isPicker = picker.isRegistered;
    pickerName = picker.name;

    $('picker-status').textContent = isPicker ? `Registered as ${pickerName}` : 'Not registered yet.';
    $('picker-registration-section').classList.toggle('hidden', isPicker);
    $('picker-workspace').classList.toggle('hidden', !isPicker);
    $('picker-info').classList.toggle('hidden', !isPicker);

    if (isPicker) {
        $('request-recycler-section').classList.remove('hidden');
        $('picker-name-display').textContent = pickerName;
        $('total-deposited-weight').textContent = `${fmt(fromGwei(picker.totalDepositedWeight), 3)} grams`;
        $('total-avax-earnings').textContent = `${fmt(fromEther(picker.totalEarnings), 6)} AVAX`;
        renderPickerDeposits();
    }
}

$('register-picker-btn').addEventListener('click', async () => {
    if (!contract || !currentAccount) return needWallet();
    const name = $('picker-name-input').value.trim();
    if (!name) return showMessage('Enter your name to register.', 'error');

    showLoading('Confirm in your wallet, then wait for the network…');
    try {
        await contract.methods.registerPicker(name).send({ from: currentAccount });
        showMessage('You are registered as a picker.', 'success');
        await refreshAll();
    } catch (error) {
        console.error(error);
        showMessage(explain(error, 'Registration failed. This wallet may already be registered.'), 'error');
    } finally {
        hideLoading();
    }
});

$('request-recycler-btn').addEventListener('click', async () => {
    if (!contract || !currentAccount) return needWallet();
    if (!isPicker) return showMessage('Register as a picker before requesting a recycler.', 'error');

    showLoading('Confirm in your wallet, then wait for the network…');
    try {
        const result = await contract.methods.requestRecycler().send({ from: currentAccount });
        const event = result.events && result.events.RecyclerRequested;
        if (event) {
            const depositId = event.returnValues.depositId;
            $('deposit-id-value').textContent = depositId;
            $('request-id-display').classList.remove('hidden');
            showMessage(`Request created. Your deposit ID is ${depositId}.`, 'success');
        } else {
            console.error('No RecyclerRequested event found in the transaction receipt.');
            showMessage('Request created, but the deposit ID could not be read. Find it in your deposits table below.', 'info');
        }
        await refreshAll();
    } catch (error) {
        console.error(error);
        showMessage(explain(error, 'The request failed. Try again.'), 'error');
    } finally {
        hideLoading();
    }
});

$('copy-deposit-id').addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText($('deposit-id-value').textContent);
        toast('Deposit ID copied.');
    } catch (error) {
        toast('Could not copy. Select the number and copy it by hand.');
    }
});

/* ---------- Recyclers ---------- */

async function updateRecyclerDashboard() {
    const recycler = await contract.methods.recyclers(currentAccount).call();
    isRecycler = recycler.isRegistered;
    recyclerName = recycler.name;

    $('recycler-status').textContent = isRecycler ? `Registered as ${recyclerName}` : 'Not registered yet.';
    $('recycler-registration-section').classList.toggle('hidden', isRecycler);
    $('recycler-workspace').classList.toggle('hidden', !isRecycler);
    $('recycler-info').classList.toggle('hidden', !isRecycler);

    if (isRecycler) {
        $('recycler-name-display').textContent = recyclerName;
        $('total-recycler-paid-avax').textContent = `${fmt(fromEther(recycler.totalPaid), 6)} AVAX`;
        $('total-verified-deposits').textContent = fmt(recycler.verifiedDepositCount, 0);
        renderOpenDeposits();
    }
}

$('register-recycler-btn').addEventListener('click', async () => {
    if (!contract || !currentAccount) return needWallet();
    const name = $('recycler-name-input').value.trim();
    if (!name) return showMessage('Enter your name to register.', 'error');

    showLoading('Confirm in your wallet, then wait for the network…');
    try {
        await contract.methods.registerRecycler(name).send({ from: currentAccount });
        showMessage('You are registered as a recycler.', 'success');
        await refreshAll();
    } catch (error) {
        console.error(error);
        showMessage(explain(error, 'Registration failed. This wallet may already be registered.'), 'error');
    } finally {
        hideLoading();
    }
});

$('deposit-verify-btn').addEventListener('click', async () => {
    if (!contract || !currentAccount) return needWallet();
    if (!isRecycler) return showMessage('Only registered recyclers can verify deposits.', 'error');

    const depositId = $('deposit-verify-id').value.trim();
    const weight = $('deposit-verify-weight').value.trim();
    if (!depositId || !weight) return showMessage('Enter a deposit ID and a weight.', 'error');
    if (!/^\d+$/.test(depositId)) return showMessage('The deposit ID must be a whole number.', 'error');
    if (!(Number(weight) > 0)) return showMessage('The weight must be greater than zero.', 'error');

    showLoading('Confirm in your wallet, then wait for the network…');
    try {
        const weightWei = window.web3.utils.toWei(weight, 'gwei');
        await contract.methods.depositAndVerifyPlastic(depositId, weightWei).send({ from: currentAccount });
        showMessage('Deposit verified.', 'success');
        $('deposit-verify-id').value = '';
        $('deposit-verify-weight').value = '';
        await refreshAll();
    } catch (error) {
        console.error(error);
        showMessage(explain(error, 'Verification failed. Check the deposit ID and make sure it is not already verified.'), 'error');
    } finally {
        hideLoading();
    }
});

$('make-payment-btn').addEventListener('click', async () => {
    if (!contract || !currentAccount) return needWallet();
    if (!isRecycler) return showMessage('Only registered recyclers can make payments.', 'error');

    const depositId = $('payment-deposit-id').value.trim();
    const amount = $('payment-amount').value.trim();
    if (!depositId || !amount) return showMessage('Enter a deposit ID and an amount.', 'error');
    if (!/^\d+$/.test(depositId)) return showMessage('The deposit ID must be a whole number.', 'error');
    if (!(Number(amount) > 0)) return showMessage('The amount must be greater than zero.', 'error');

    showLoading('Confirm in your wallet, then wait for the network…');
    try {
        const amountWei = window.web3.utils.toWei(amount, 'ether');
        await contract.methods.makePayment(depositId).send({ from: currentAccount, value: amountWei });
        showMessage('Payment sent.', 'success');
        $('payment-deposit-id').value = '';
        $('payment-amount').value = '';
        await refreshAll();
    } catch (error) {
        console.error(error);
        showMessage(explain(error, 'Payment failed. Check that the deposit is verified and not already paid.'), 'error');
    } finally {
        hideLoading();
    }
});

/* "Verify" and "Pay" buttons in the open-deposits table fill in the forms. */
$('pending-requests-table-body').addEventListener('click', (e) => {
    const button = e.target.closest('button[data-action]');
    if (!button) return;
    if (button.dataset.action === 'verify') {
        $('deposit-verify-id').value = button.dataset.id;
        $('deposit-verify-weight').focus();
    } else {
        $('payment-deposit-id').value = button.dataset.id;
        $('payment-amount').focus();
    }
});

/* ---------- Start ---------- */

$('year').textContent = new Date().getFullYear();
route(true);

(async function start() {
    if (!window.ethereum) return;
    showLoading('Checking your wallet…');
    try {
        await initializeApp(false);
    } catch (error) {
        console.error(error);
    } finally {
        hideLoading();
    }
})();
