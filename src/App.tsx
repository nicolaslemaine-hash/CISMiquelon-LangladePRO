import React from "react";
import "./styles.css";

export default function SPCalculator() {
  const [debit, setDebit] = React.useState(500);
  const [longueur45, setLongueur45] = React.useState(100);
  const [longueur70, setLongueur70] = React.useState(0);
  const [denivele, setDenivele] = React.useState(0);
  const [pressionLance, setPressionLance] = React.useState(6);

  const perte45 = (debit / 100) ** 2 * (longueur45 / 100) * 0.24;
  const perte70 = (debit / 100) ** 2 * (longueur70 / 100) * 0.024;
  const perteDenivele = denivele * 0.1;

  const pressionTotale = (
    perte45 +
    perte70 +
    perteDenivele +
    pressionLance
  ).toFixed(1);

  return (
    <div className="min-h-screen bg-black text-white p-6 flex items-center justify-center">
      <div className="w-full max-w-md bg-zinc-900 rounded-3xl shadow-2xl border border-red-700 p-6 space-y-5">
        <div className="text-center space-y-2">
          <div className="text-3xl font-black tracking-wide text-red-500">
            NICO.LEM
          </div>
          <div className="text-sm uppercase tracking-widest text-zinc-400">
            Calculatrice SP • Pertes de charge
          </div>
          <div className="text-xs text-zinc-500">Miquelon-Langlade</div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-zinc-300">Débit (L/min)</label>
            <input
              type="number"
              value={debit}
              onChange={(e) => setDebit(Number(e.target.value))}
              className="w-full mt-1 bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-lg"
            />
          </div>

          <div>
            <label className="text-sm text-zinc-300">Longueur DN45 (m)</label>
            <input
              type="number"
              value={longueur45}
              onChange={(e) => setLongueur45(Number(e.target.value))}
              className="w-full mt-1 bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-lg"
            />
          </div>

          <div>
            <label className="text-sm text-zinc-300">Longueur DN70 (m)</label>
            <input
              type="number"
              value={longueur70}
              onChange={(e) => setLongueur70(Number(e.target.value))}
              className="w-full mt-1 bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-lg"
            />
          </div>

          <div>
            <label className="text-sm text-zinc-300">
              Dénivelé positif (m)
            </label>
            <input
              type="number"
              value={denivele}
              onChange={(e) => setDenivele(Number(e.target.value))}
              className="w-full mt-1 bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-lg"
            />
          </div>

          <div>
            <label className="text-sm text-zinc-300">
              Pression lance (bar)
            </label>
            <input
              type="number"
              value={pressionLance}
              onChange={(e) => setPressionLance(Number(e.target.value))}
              className="w-full mt-1 bg-zinc-800 border border-zinc-700 rounded-xl p-3 text-lg"
            />
          </div>
        </div>

        <div className="bg-red-700 rounded-2xl p-5 text-center shadow-lg">
          <div className="text-sm uppercase tracking-widest text-red-100">
            Pression pompe recommandée
          </div>
          <div className="text-5xl font-black mt-2">{pressionTotale} bar</div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center text-sm">
          <div className="bg-zinc-800 rounded-xl p-3">
            <div className="text-zinc-400">Perte DN45</div>
            <div className="text-xl font-bold text-red-400">
              {perte45.toFixed(1)} bar
            </div>
          </div>

          <div className="bg-zinc-800 rounded-xl p-3">
            <div className="text-zinc-400">Perte DN70</div>
            <div className="text-xl font-bold text-red-400">
              {perte70.toFixed(1)} bar
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-zinc-500 pt-2">
          Outil indicatif pour manœuvres et entraînements SPV
        </div>
      </div>
    </div>
  );
}
