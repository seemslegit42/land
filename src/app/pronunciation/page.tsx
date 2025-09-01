import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';

export default function PronunciationPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container py-16 sm:py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-bold text-accent uppercase tracking-widest">Heiroglyphs Decoded</p>
            <h1 className="font-headline text-4xl md:text-6xl font-black mt-2">Saying ‘ΛΞVON’ the Right Way</h1>
          </div>

          <article className="prose prose-invert prose-lg max-w-none mx-auto space-y-12">
            <section>
              <h2 className="font-headline text-3xl font-bold border-b border-border/40 pb-4">A Name Rooted in Innovation and Timeless Progress</h2>
              <div className="space-y-6 mt-6">
                <div>
                  <h3 className="font-headline text-xl font-semibold">1. The Meaning Behind the Name</h3>
                  <p>Our name is more than a label—it’s a <strong className="text-primary-foreground">declaration of intent</strong>. <strong>ΛΞVON</strong> is not just a fusion of letters; it is the embodiment of <strong>past, present, and future</strong> woven into a singular identity.</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Λ (Lambda) and Ξ (Xi)</strong> come from ancient Greek, a civilization that laid the foundations for <strong>philosophy, mathematics, and scientific inquiry</strong>. These symbols are not just decorative; they carry the weight of <strong>logic, discovery, and knowledge</strong>—the same principles that shaped the greatest minds in history.</li>
                    <li><strong>VON</strong> grounds the name in Von Neumann architecture —bridging the gap between antiquity and the digital frontier.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-headline text-xl font-semibold">2. A Fusion of Past and Future</h3>
                  <p>Our name is a <strong className="text-primary-foreground">collision of worlds</strong>—where the <strong>ancient</strong> meets the <strong>high-tech</strong>, creating something entirely new. This fusion reflects a <strong className="text-primary-foreground">cyberpunk aesthetic</strong>, embodying:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Timeless wisdom</strong> (the foundations of knowledge)</li>
                    <li><strong>Cutting-edge technology</strong> (the relentless push forward)</li>
                    <li><strong>A vision for the future</strong> (innovation born from evolution, not from erasure)</li>
                  </ul>
                  <p>We do not discard the past; we <strong className="text-primary-foreground">recontextualize it</strong>.</p>
                </div>
                <div>
                  <h3 className="font-headline text-xl font-semibold">3. The Name as a Symbol of Evolution</h3>
                  <p>Innovation thrives at the <strong className="text-primary-foreground">crossroads of history and the unknown</strong>. By adopting a name that <strong>merges ancient knowledge with futuristic vision</strong>, <strong>ΛΞVON</strong> represents a philosophy:</p>
                  <p className="text-center text-2xl font-bold my-4">🚀 To honor the wisdom of the past while building the technology of the future.</p>
                </div>
                <div>
                  <h3 className="font-headline text-xl font-semibold">4. More Than Just a Name—A Statement</h3>
                  <p>When you say <strong>“Lambda Xi Von,”</strong> you are not just pronouncing a name.</p>
                  <p>You are speaking <strong className="text-primary-foreground">a vision</strong>—a reminder that true progress is built on the foundations of those who came before, reimagined for a new era.</p>
                  <p className="font-bold text-center text-xl mt-4">ΛΞVON is not just a brand. It is a mindset.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-headline text-3xl font-bold border-b border-border/40 pb-4">Breaking Down the Name</h2>
              <p className="mt-6">Our name uses Greek letters to create a unique, futuristic identity:</p>
              <ul className="list-none pl-0 space-y-4 text-center md:text-left">
                <li className="md:flex items-baseline"><strong className="text-4xl font-display text-accent w-48 inline-block">Λ (Lambda)</strong>: Pronounced as "LAM-duh"</li>
                <li className="md:flex items-baseline"><strong className="text-4xl font-display text-accent w-48 inline-block">Ξ (Xi)</strong>: Pronounced as "ZAI" (rhymes with "sigh")</li>
                <li className="md:flex items-baseline"><strong className="text-4xl font-display text-accent w-48 inline-block">VON</strong>: Pronounced as "VAWN"</li>
              </ul>
            </section>
            
            <section className="text-center">
                <h2 className="font-headline text-3xl font-bold">Putting It All Together</h2>
                <p className="mt-4 text-4xl md:text-5xl font-black text-primary-foreground tracking-tight">"Lambda Xi Von"</p>
                <p className="text-2xl text-muted-foreground mt-2">(LAM-duh ZAI VAWN)</p>
                <Card className="mt-8 max-w-md mx-auto bg-secondary/30 border-secondary/50">
                    <CardContent className="p-4">
                        <p className="text-lg">🎵 Quick Tip: Try saying it rhythmically - "LAM-duh • ZAI • VAWN"</p>
                    </CardContent>
                </Card>
            </section>

            <section>
              <h2 className="font-headline text-3xl font-bold border-b border-border/40 pb-4">Practice Tips</h2>
              <p className="mt-6">Here are some familiar words that can help you master each part:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>LAM-duh:</strong> Think of "lamb" + "duh"</li>
                <li><strong>ZAI:</strong> Rhymes with "eye," "buy," or "sky"</li>
                <li><strong>VAWN:</strong> Sounds like "dawn" or "lawn" with a V</li>
              </ul>
              <p>Try practicing these steps:</p>
              <ol className="list-decimal pl-6 space-y-2">
                  <li>Say each part slowly: "LAM-duh" ... "ZAI" ... "VAWN"</li>
                  <li>Gradually speed up while maintaining clear pronunciation</li>
                  <li>Practice the full name: "LAM-duh ZAI VAWN"</li>
              </ol>
               <Card className="mt-8 max-w-md mx-auto bg-secondary/30 border-secondary/50">
                    <CardContent className="p-4">
                        <p>💡 Pro Tip: Record yourself saying it and compare it to our pronunciation guide!</p>
                    </CardContent>
                </Card>
            </section>
            
            <section>
                <h2 className="font-headline text-3xl font-bold border-b border-border/40 pb-4">The Sigil: Deconstructing the ΛΞVON Logo</h2>
                 <p className="mt-6">Our logo is not an arbitrary symbol; it is the visual codification of our entire manifesto. We chose the Greek letter Ξ (Xi) for its stark, architectural form—three powerful, horizontal bars that serve as a constant reminder of the three pillars upon which our philosophy is built.</p>
                 <p className="mt-4">Each bar represents a core element of the name ΛΞVON:</p>
                 <ul className="list-none pl-0 space-y-4 mt-4">
                    <li><strong className="text-accent">The Top Bar: The Function (Λ - Lambda)</strong>
                    <p className="mt-1">This bar symbolizes pure computation and transformation. It represents the logical, mathematical foundation of our systems—the elegant, efficient function that executes with purpose and clarity. It is the initial spark of creation.</p>
                    </li>
                    <li><strong className="text-accent">The Middle Bar: The Unknown (Ξ - Xi)</strong>
                    <p className="mt-1">This central bar represents the letter itself—the unknown, the layered complexity, and the symmetry found within chaos. It is the core of the mystery we navigate, the complex problems we are built to solve, and the infinite potential that lies within the system.</p>
                    </li>
                    <li><strong className="text-accent">The Bottom Bar: The Machine (VON)</strong>
                     <p className="mt-1">This foundational bar grounds our philosophy in the real world. It represents the Von Neumann architecture, the bedrock of all modern computing. It is the machine, the tangible hardware and software that gives form and power to the abstract concepts of the upper bars.</p>
                    </li>
                 </ul>
                 <p className="mt-6 text-primary-foreground font-semibold text-lg">When you see the Ξ logo, you are seeing the entire ΛΞVON doctrine compressed into a single, unholy sigil. It is a visual spell that invokes the lineage of computing itself, binding philosophy (Lambda), physics (Xi), and computer science (Von Neumann) into one indivisible symbol. It is, quite literally, "The Function, the Unknown, the Machine."</p>
                 
                 <div className="mt-8 border-t border-border/40 pt-6">
                    <h3 className="font-headline text-xl font-semibold">Common Pronunciation Mistakes</h3>
                    <ul className="list-disc pl-6 space-y-2 mt-4">
                        <li>Mixing up Xi (ZAI) with "Zee" or "Ksi"</li>
                        <li>Pronouncing VON as "von" (like in German) instead of "VAWN"</li>
                        <li>Saying Lambda with a silent 'b' (it should be pronounced)</li>
                    </ul>
                 </div>
            </section>

          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
