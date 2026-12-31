import React from 'react';

const InfoPanel: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 text-sm">
      <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
        <h3 className="text-sky-400 font-bold mb-2">Local Neighborhood</h3>
        <p className="text-slate-400">
          Stars within 50 parsecs of the Sun. Most follow the standard thin disk rotation (near V=0 relative to LSR). <span className="text-xs text-slate-500 block mt-1">Dashed line: 1.5σ Velocity Dispersion.</span>
        </p>
      </div>
      <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
        <h3 className="text-amber-400 font-bold mb-2">Pleiades Cluster</h3>
        <p className="text-slate-400">
          A young open cluster / moving group. These stars share a common motion vector through the galaxy. In a Toomre diagram, they appear as a tight clump.
        </p>
      </div>
      <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
        <h3 className="text-red-500 font-bold mb-2">Radcliffe Wave</h3>
        <p className="text-slate-400">
          A monolithic gaseous structure forming the backbone of the Local Arm. It contains many young stellar nurseries and exhibits coherent sinusoidal wave motion.
        </p>
      </div>
      <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
        <h3 className="text-white font-bold mb-2">Famous Stars</h3>
        <p className="text-slate-400">
          Specific bright/notable stars (like Arcturus, Sirius, Vega) plotted individually to show their kinematic relation to the Sun and other groups.
        </p>
      </div>
      <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
        <h3 className="text-orange-400 font-bold mb-2">Cygnus Region</h3>
        <p className="text-slate-400">
          Includes the Cygnus X-1 region and OB3 association. These young, massive stars trace the Local Spiral Arm features, often showing distinct streaming motions relative to the standard disk.
        </p>
      </div>
      <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
        <h3 className="text-lime-400 font-bold mb-2">Cygnus Rift</h3>
        <p className="text-slate-400">
          A massive lane of obscuring dust in the Galactic plane. Stars associated with these dark clouds show kinematic features related to the local spiral arm's dust lanes.
        </p>
      </div>
      <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
        <h3 className="text-teal-400 font-bold mb-2">Auriga Peninsula</h3>
        <p className="text-slate-400">
          A substructure in the local spiral structure. Stars here often exhibit kinematics related to the Gould Belt expansion or local arm resonance features.
        </p>
      </div>
      <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
        <h3 className="text-pink-400 font-bold mb-2">Nyx Stream (Disk Stream)</h3>
        <p className="text-slate-400">
          Unlike Halo streams, Nyx is a <strong>Prograde/Disk Stream</strong>. It moves <em>with</em> the galactic rotation. Its origin is debated: either a merged dwarf galaxy or a natural resonance caused by the Milky Way's central bar.
        </p>
      </div>
      <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
        <h3 className="text-purple-400 font-bold mb-2">Omega Centauri</h3>
        <p className="text-slate-400">
          Stripped core of a dwarf galaxy. Note the high retrograde velocity (negative V) and large dispersion ellipse, indicating a hot dynamical system.
        </p>
      </div>
      <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
        <h3 className="text-green-400 font-bold mb-2">Halo Streams</h3>
        <p className="text-slate-400">
          Remnants of cannibalized dwarf galaxies (e.g., Helmi, GD-1). Unlike disk streams, these have <strong>high energy</strong>, retrograde orbits, or high vertical velocities (W), placing them far from the center (0,0).
        </p>
      </div>
    </div>
  );
};

export default InfoPanel;
