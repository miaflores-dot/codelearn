'use client'
import { useState } from 'react'
import Link from 'next/link'

const vulnerabilities = [
  {
    id: 'reentrancy',
    severity: 'CRÍTICA',
    severityColor: '#ef4444',
    icon: '🔄',
    title: 'Reentrancy Attack',
    description: 'El contrato atacante llama repetidamente a una función antes de que el estado se actualice, vaciando fondos.',
    realCase: 'El hack de The DAO (2016) robó 3.6M ETH usando reentrancy.',
    vulnerable: `// ❌ VULNERABLE
contract VulnerableBank {
    mapping(address => uint) public balances;

    function withdraw() public {
        uint amount = balances[msg.sender];
        // ⚠️ Llama al externo ANTES de actualizar estado
        (bool success,) = msg.sender.call{value: amount}("");
        require(success);
        balances[msg.sender] = 0; // ← Demasiado tarde
    }
}`,
    secure: `// ✅ SEGURO — Patrón Checks-Effects-Interactions
contract SecureBank {
    mapping(address => uint) public balances;
    bool private locked;

    modifier noReentrant() {
        require(!locked, "No reentrant");
        locked = true;
        _;
        locked = false;
    }

    function withdraw() public noReentrant {
        uint amount = balances[msg.sender];
        require(amount > 0, "Sin saldo");
        balances[msg.sender] = 0; // ← Primero actualiza
        (bool success,) = msg.sender.call{value: amount}("");
        require(success, "Transferencia fallida");
    }
}`,
    fix: 'Usar el patrón Checks-Effects-Interactions (CEI): primero verifica, luego actualiza estado, luego interactúa con externos. Usar ReentrancyGuard de OpenZeppelin.',
  },
  {
    id: 'overflow',
    severity: 'ALTA',
    severityColor: '#f97316',
    icon: '📊',
    title: 'Integer Overflow / Underflow',
    description: 'Operaciones aritméticas que superan el límite máximo o mínimo de un tipo entero, causando valores inesperados.',
    realCase: 'BeautyChain (BEC) token exploit (2018): overflow permitió acuñar tokens ilimitados.',
    vulnerable: `// ❌ VULNERABLE (Solidity < 0.8.0)
contract VulnerableToken {
    mapping(address => uint8) public balances;

    function transfer(address to, uint8 amount) public {
        // Si balances[msg.sender] = 5 y amount = 6
        // 5 - 6 = 255 (underflow en uint8!)
        balances[msg.sender] -= amount;
        balances[to] += amount;
    }
}`,
    secure: `// ✅ SEGURO — Solidity 0.8+ tiene overflow checks built-in
pragma solidity ^0.8.20;

contract SecureToken {
    mapping(address => uint256) public balances;

    function transfer(address to, uint256 amount) public {
        // Solidity 0.8+ lanza revert automáticamente en overflow
        require(balances[msg.sender] >= amount, "Saldo insuficiente");
        balances[msg.sender] -= amount;
        balances[to] += amount;
    }
}`,
    fix: 'Usar Solidity ≥ 0.8.0 que tiene protección automática. Para versiones anteriores, usar SafeMath de OpenZeppelin.',
  },
  {
    id: 'access-control',
    severity: 'ALTA',
    severityColor: '#f97316',
    icon: '🔑',
    title: 'Falta de Control de Acceso',
    description: 'Funciones críticas sin restricciones de acceso permiten que cualquier dirección las ejecute.',
    realCase: 'Parity Wallet hack (2017): función no protegida permitió que alguien tomara ownership.',
    vulnerable: `// ❌ VULNERABLE
contract VulnerableVault {
    address public owner;

    // ⚠️ Cualquiera puede llamar esto
    function setOwner(address newOwner) public {
        owner = newOwner;
    }

    function withdraw() public {
        require(msg.sender == owner);
        payable(owner).transfer(address(this).balance);
    }
}`,
    secure: `// ✅ SEGURO — OpenZeppelin Ownable
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";

contract SecureVault is Ownable {
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN");

    constructor() Ownable(msg.sender) {}

    // Solo el owner puede llamar
    function withdraw() public onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }

    function emergencyPause() public onlyOwner {
        // lógica de emergencia
    }
}`,
    fix: 'Usar OpenZeppelin Ownable o AccessControl. Aplicar modifier onlyOwner o roles específicos en todas las funciones administrativas.',
  },
  {
    id: 'frontrunning',
    severity: 'MEDIA',
    severityColor: '#eab308',
    icon: '🏃',
    title: 'Front-Running (MEV)',
    description: 'Un atacante observa transacciones pendientes en el mempool y las adelanta con mayor gas para obtener ventaja.',
    realCase: 'Bots MEV en Uniswap extraen millones en sandwich attacks diariamente.',
    vulnerable: `// ❌ VULNERABLE a front-running
contract VulnerableGame {
    bytes32 private secretHash;
    uint public prize = 1 ether;

    // Atacante ve tu tx en mempool y envía la misma
    // con más gas antes que tú
    function guess(string memory secret) public {
        require(keccak256(bytes(secret)) == secretHash);
        payable(msg.sender).transfer(prize);
    }
}`,
    secure: `// ✅ SEGURO — Commit-Reveal scheme
contract SecureGame {
    mapping(address => bytes32) public commitments;
    uint public revealDeadline;

    // Fase 1: Commit (ocultas tu respuesta)
    function commit(bytes32 hash) public {
        commitments[msg.sender] = hash;
        revealDeadline = block.timestamp + 1 hours;
    }

    // Fase 2: Reveal (después del deadline)
    function reveal(string memory secret, bytes32 salt) public {
        require(block.timestamp > revealDeadline);
        bytes32 hash = keccak256(abi.encodePacked(secret, salt));
        require(hash == commitments[msg.sender]);
        // procesar ganador
    }
}`,
    fix: 'Usar el patrón Commit-Reveal. Implementar slippage protection en DEX. Usar Flashbots para transacciones privadas.',
  },
  {
    id: 'tx-origin',
    severity: 'ALTA',
    severityColor: '#f97316',
    icon: '🎯',
    title: 'tx.origin Phishing',
    description: 'Usar tx.origin en lugar de msg.sender permite ataques de phishing donde contratos intermediarios engañan al usuario.',
    realCase: 'Múltiples wallets han sido vaciadas por contratos que explotan tx.origin.',
    vulnerable: `// ❌ VULNERABLE
contract VulnerableWallet {
    address owner;

    function transfer(address to, uint amount) public {
        // tx.origin es el usuario original, no el contrato que llama
        // Un contrato atacante puede hacer que el usuario lo llame
        require(tx.origin == owner, "No autorizado");
        payable(to).transfer(amount);
    }
}`,
    secure: `// ✅ SEGURO — Usar msg.sender
contract SecureWallet {
    address owner;

    modifier onlyOwner() {
        // msg.sender = quien directamente llama la función
        require(msg.sender == owner, "No autorizado");
        _;
    }

    function transfer(address to, uint amount) public onlyOwner {
        require(address(this).balance >= amount, "Saldo insuficiente");
        payable(to).transfer(amount);
    }
}`,
    fix: 'Nunca usar tx.origin para autenticación. Siempre usar msg.sender. tx.origin solo es seguro para verificar que NO es un contrato.',
  },
  {
    id: 'flash-loan',
    severity: 'CRÍTICA',
    severityColor: '#ef4444',
    icon: '⚡',
    title: 'Flash Loan Attacks',
    description: 'Los flash loans permiten pedir prestado millones sin colateral en una sola tx para manipular precios y explotar protocolos.',
    realCase: 'Beanstalk Protocol (2022): $182M robados usando flash loan para tomar control de governance.',
    vulnerable: `// ❌ VULNERABLE — Oracle manipulation
contract VulnerableProtocol {
    IUniswapV2Pair public pair;

    function getPrice() public view returns (uint) {
        // Precio spot de Uniswap — manipulable con flash loan
        (uint r0, uint r1,) = pair.getReserves();
        return r1 / r0;
    }

    function liquidate(address user) public {
        // Si el precio es manipulado, liquidación incorrecta
        require(getPrice() < collateralRatio(user));
        // ... liquidar
    }
}`,
    secure: `// ✅ SEGURO — TWAP Oracle (Time-Weighted Average Price)
import "@uniswap/v3-periphery/contracts/libraries/OracleLibrary.sol";
import "@chainlink/contracts/src/v0.8/interfaces/AggregatorV3Interface.sol";

contract SecureProtocol {
    AggregatorV3Interface internal priceFeed;

    constructor(address _feed) {
        priceFeed = AggregatorV3Interface(_feed);
    }

    function getPrice() public view returns (int) {
        // Chainlink: precio off-chain resistente a manipulación
        (, int price,,,) = priceFeed.latestRoundData();
        return price;
    }
}`,
    fix: 'Usar oracles descentralizados (Chainlink, Pyth) o TWAP de Uniswap V3. Nunca usar precio spot como oracle. Implementar timelocks en governance.',
  },
]

const auditChecklist = [
  { cat: 'Control de Acceso', items: ['¿Todas las funciones admin tienen onlyOwner/roles?', '¿Constructor inicializa owner correctamente?', '¿Hay funciones que deberían ser private/internal?'] },
  { cat: 'Manejo de Fondos', items: ['¿Patrón CEI implementado en withdrawals?', '¿ReentrancyGuard en funciones con external calls?', '¿Balance tracking correcto antes/después de transfers?'] },
  { cat: 'Inputs y Validación', items: ['¿Validación de address(0) en parámetros?', '¿Límites de arrays para evitar DoS?', '¿Overflow protection activa (Solidity 0.8+)?'] },
  { cat: 'Oracles y Precios', items: ['¿Usando Chainlink o TWAP en lugar de spot price?', '¿Protección contra price manipulation?', '¿Staleness check en datos del oracle?'] },
  { cat: 'Upgrades y Governance', items: ['¿Timelock en funciones de governance?', '¿Multisig para operaciones críticas?', '¿Proxy pattern correcto si upgradeable?'] },
]

export default function SecurityPage() {
  const [selected, setSelected] = useState(vulnerabilities[0])
  const [view, setView] = useState<'vuln' | 'secure'>('vuln')

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/blockchain" className="text-slate-400 hover:text-white text-sm mb-4 inline-flex items-center gap-1">
            ← Volver a Blockchain
          </Link>
          <h1 className="text-5xl font-black mt-4 mb-4">🛡️ Smart Contract Security</h1>
          <p className="text-slate-400 text-xl">Vulnerabilidades reales, ataques documentados y cómo proteger tus contratos.</p>
        </div>

        <div className="flex gap-6">
          {/* Sidebar — vulnerabilities list */}
          <div className="w-64 shrink-0 hidden lg:block">
            <div className="glass rounded-2xl overflow-hidden sticky top-20">
              <div className="p-4 border-b border-white/5">
                <h3 className="font-bold text-sm text-slate-400 uppercase tracking-wider">Vulnerabilidades</h3>
              </div>
              {vulnerabilities.map(v => (
                <button
                  key={v.id}
                  onClick={() => { setSelected(v); setView('vuln') }}
                  className={`w-full text-left p-4 border-b border-white/5 transition-all
                    ${selected.id === v.id ? 'bg-white/5' : 'hover:bg-white/3'}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span>{v.icon}</span>
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded"
                      style={{ background: v.severityColor + '22', color: v.severityColor }}>
                      {v.severity}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-300">{v.title}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Mobile selector */}
            <div className="lg:hidden mb-4">
              <select
                value={selected.id}
                onChange={e => setSelected(vulnerabilities.find(v => v.id === e.target.value)!)}
                className="w-full glass rounded-xl px-4 py-3 text-white bg-slate-900 border border-white/10 outline-none"
              >
                {vulnerabilities.map(v => (
                  <option key={v.id} value={v.id}>{v.icon} {v.title}</option>
                ))}
              </select>
            </div>

            {/* Vulnerability detail */}
            <div className="glass rounded-2xl p-8 mb-6">
              <div className="flex items-start gap-4 mb-6">
                <span className="text-5xl">{selected.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-black px-3 py-1 rounded-full"
                      style={{ background: selected.severityColor + '22', color: selected.severityColor }}>
                      {selected.severity}
                    </span>
                  </div>
                  <h2 className="text-3xl font-black mb-2">{selected.title}</h2>
                  <p className="text-slate-300 text-lg leading-relaxed">{selected.description}</p>
                </div>
              </div>

              {/* Real case */}
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6">
                <p className="text-red-400 text-sm font-semibold mb-1">⚠️ Caso Real Documentado</p>
                <p className="text-slate-300 text-sm">{selected.realCase}</p>
              </div>

              {/* Code toggle */}
              <div className="flex gap-2 mb-4">
                <button onClick={() => setView('vuln')}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all
                    ${view === 'vuln' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-white/5 text-slate-400 hover:text-white'}`}>
                  ❌ Código Vulnerable
                </button>
                <button onClick={() => setView('secure')}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all
                    ${view === 'secure' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-white/5 text-slate-400 hover:text-white'}`}>
                  ✅ Código Seguro
                </button>
              </div>

              <div className="rounded-xl overflow-hidden border border-white/10">
                <div className="bg-slate-900 px-4 py-2.5 flex items-center justify-between border-b border-white/10">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                  <span className="text-slate-500 text-xs code-font">
                    {view === 'vuln' ? selected.title + '_vulnerable.sol' : selected.title + '_secure.sol'}
                  </span>
                  <Link
                    href={`/playground?lang=sol&code=${encodeURIComponent(view === 'vuln' ? selected.vulnerable : selected.secure)}`}
                    className="text-sky-400 text-xs hover:text-sky-300 font-semibold"
                  >
                    ⚡ Playground →
                  </Link>
                </div>
                <pre className="bg-slate-950 p-6 overflow-x-auto text-sm code-font leading-relaxed text-slate-300">
                  <code>{view === 'vuln' ? selected.vulnerable : selected.secure}</code>
                </pre>
              </div>

              {/* Fix */}
              <div className="mt-6 bg-green-500/10 border border-green-500/20 rounded-xl p-5">
                <p className="text-green-400 font-bold mb-2">✅ Cómo Protegerte</p>
                <p className="text-slate-300 text-sm leading-relaxed">{selected.fix}</p>
              </div>
            </div>

            {/* Audit Checklist */}
            <div className="glass rounded-2xl p-8">
              <h2 className="text-2xl font-black mb-6">📋 Checklist de Auditoría</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {auditChecklist.map(({ cat, items }) => (
                  <div key={cat} className="bg-white/3 rounded-xl p-5 border border-white/5">
                    <h3 className="font-bold text-sky-400 mb-3 text-sm uppercase tracking-wide">{cat}</h3>
                    <ul className="space-y-2">
                      {items.map(item => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-400">
                          <span className="text-slate-600 mt-0.5">☐</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-6 bg-sky-500/10 border border-sky-500/20 rounded-xl p-5">
                <h3 className="font-bold text-sky-400 mb-2">🔧 Herramientas de Auditoría</h3>
                <div className="flex flex-wrap gap-3 text-sm text-slate-400">
                  {['Slither (Trail of Bits)', 'Mythril', 'Echidna (Fuzzing)', 'Foundry', 'Hardhat + OpenZeppelin', 'Certora Prover'].map(tool => (
                    <span key={tool} className="bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">{tool}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
