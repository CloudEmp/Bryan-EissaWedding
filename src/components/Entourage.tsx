import { motion } from 'motion/react';

const parents = {
  bride: "Mr. & Mrs. Dela Cruz",
  groom: "Mr. & Mrs. Santos"
};

const sponsors = [
  "Dr. Roberto & Engr. Maria Tolentino",
  "Atty. Jose & Dr. Clara Garcia"
];

const weddingParty = {
  bridesmaids: ["Anna Dela Cruz", "Bea Alonzo", "Carla Abellana"],
  groomsmen: ["David Santos", "Eric Fernandez", "Frank Gomez"]
};

export default function Entourage() {
  return (
    <section id="entourage" className="py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-20"
        >
          <span className="text-[10px] uppercase font-sans tracking-[0.2em] mb-4 block gold-text">04. Entourage</span>
          <h2 className="font-serif text-3xl md:text-4xl font-light">The People We Love</h2>
        </motion.div>

        <div className="space-y-24">
          {/* Parents */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-serif italic text-2xl mb-8 opacity-80">Parents</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans font-light tracking-wide">
              <div>
                <div className="text-[10px] uppercase tracking-widest opacity-40 mb-2">Bride's Parents</div>
                <div className="text-lg">{parents.bride}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest opacity-40 mb-2">Groom's Parents</div>
                <div className="text-lg">{parents.groom}</div>
              </div>
            </div>
          </motion.div>

          {/* Sponsors */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-serif italic text-2xl mb-8 opacity-80">Principal Sponsors</h3>
            <div className="space-y-4 font-sans font-light tracking-wide text-lg">
              {sponsors.map((sponsor, i) => (
                <div key={i}>{sponsor}</div>
              ))}
            </div>
          </motion.div>

          {/* Party */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-serif italic text-2xl mb-8 opacity-80">Wedding Party</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-sans font-light tracking-wide">
              <div>
                <div className="text-[10px] uppercase tracking-widest opacity-40 mb-4">Bridesmaids</div>
                <div className="space-y-3">
                  {weddingParty.bridesmaids.map((name) => <div key={name}>{name}</div>)}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest opacity-40 mb-4">Groomsmen</div>
                <div className="space-y-3">
                  {weddingParty.groomsmen.map((name) => <div key={name}>{name}</div>)}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
