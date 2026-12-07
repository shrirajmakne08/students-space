const classFilter=document.getElementById('classFilter');
const subjectFilter=document.getElementById('subjectFilter');
const searchInput=document.getElementById('searchInput');
const grid=document.getElementById('chapterGrid');
const tabs=document.querySelectorAll('.subject-tab');
const modal=document.getElementById('noteModal');
let selectedChapter=null;
const icons={Physics:'⚛',Chemistry:'◈',Mathematics:'∑'};
const topicDetails={
  "Physics":{
    "Units and Measurements":["Physical quantities are expressed as a numerical value multiplied by a unit.","Use SI base units: metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol) and candela (cd).","Dimensional analysis checks equation consistency; it does not determine dimensionless constants."],
    "Motion in a Plane":["Resolve vectors into perpendicular components before applying equations.","For projectile motion without air resistance, horizontal acceleration is zero and vertical acceleration is g downward.","Uniform circular motion has centripetal acceleration directed toward the centre: a = v²/r = ω²r."],
    "Laws of Motion":["Newton's first law describes inertia; the second law gives net force as rate of change of momentum.","For constant mass: ΣF = ma. Draw a separate free-body diagram for each body.","Static friction adjusts up to a maximum; kinetic friction acts during sliding."],
    "Gravitation":["Every two masses attract with force F = Gm₁m₂/r² along the line joining their centres.","Near Earth's surface, g ≈ 9.8 m s⁻²; gravitational potential energy is mgh for small height changes.","For circular satellite motion, gravity supplies the centripetal force."],
    "Chemical Bonding":["Ionic bonding involves electrostatic attraction between oppositely charged ions; covalent bonding involves shared electron pairs.","VSEPR theory predicts molecular shape by considering repulsions between electron domains.","Hybridisation is a model for describing equivalent or directed bonding orbitals."],
    "Structure of Atom":["Atomic number equals the number of protons; mass number is protons plus neutrons.","Orbitals are described by quantum numbers n, l, mₗ and mₛ.","Aufbau, Pauli exclusion and Hund's rule guide ground-state electronic configurations."],
    "Differentiation":["The derivative represents instantaneous rate of change and the slope of the tangent.","Power rule: d(xⁿ)/dx = nxⁿ⁻¹. Sum rule: differentiate each term separately.","Use the product, quotient and chain rules carefully; simplify only after differentiating."],
    "Integration":["Integration reverses differentiation and includes an arbitrary constant for indefinite integrals.","∫xⁿ dx = xⁿ⁺¹/(n+1) + C, for n ≠ −1; ∫(1/x)dx = ln|x| + C.","Choose substitution when an inner function and its derivative appear together; use integration by parts for suitable products."]
  },
  "Chemistry":{
    "Some Basic Concepts of Chemistry":["One mole contains Avogadro's number of entities (approximately 6.022 × 10²³).","Number of moles n = given mass / molar mass; use a balanced chemical equation for mole ratios.","In stoichiometry, identify the limiting reagent before calculating product formed."],
    "Chemical Equilibrium":["At dynamic equilibrium, forward and reverse reaction rates are equal; concentrations remain constant.","For aA + bB ⇌ cC + dD, Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ), omitting pure solids and liquids.","Le Chatelier's principle predicts how an equilibrium responds to concentration, pressure or temperature changes."],
    "Redox Reactions":["Oxidation is loss of electrons or increase in oxidation number; reduction is gain of electrons or decrease in oxidation number.","Oxidising agents are reduced; reducing agents are oxidised.","Balance redox equations by conserving both atoms and total charge."],
    "Solutions":["Molarity is moles of solute per litre of solution; molality is moles per kilogram of solvent.","Raoult's law relates partial vapour pressure to mole fraction for ideal solutions.","Colligative properties depend on the number of dissolved particles, not their chemical identity."],
    "Electrochemistry":["Oxidation occurs at the anode and reduction at the cathode.","Cell potential: E°cell = E°cathode − E°anode when using reduction potentials.","Conductance is the reciprocal of resistance; molar conductivity relates conductivity to concentration."],
    "Chemical Kinetics":["Reaction rate measures concentration change per unit time.","Rate law is determined experimentally; its exponents give reaction order.","For a first-order reaction, t½ = 0.693/k."],
    "Basic Principles of Organic Chemistry":["A homologous series has the same functional group and general formula, with successive members differing by –CH₂–.","Inductive, resonance and hyperconjugation effects influence stability and reactivity.","Use IUPAC rules: choose the parent chain, number it, identify substituents and assign the principal functional group."],
    "Biomolecules":["Carbohydrates are important energy sources and include monosaccharides, disaccharides and polysaccharides.","Proteins are polymers of amino acids joined by peptide bonds.","DNA and RNA are nucleic acids built from nucleotide units."]
  },
  "Mathematics":{
    "Determinants and Matrices":["A matrix is a rectangular array; only matrices of compatible order can be added or multiplied.","For a 2 × 2 matrix, det([[a,b],[c,d]]) = ad − bc.","A square matrix is invertible only when its determinant is non-zero."],
    "Vectors":["A vector has magnitude and direction; resolve it into components along chosen axes.","For vectors a and b, a·b = |a||b|cosθ; the dot product is a scalar.","For perpendicular vectors, a·b = 0."],
    "Straight Line":["Slope m = (y₂−y₁)/(x₂−x₁), when x₂ ≠ x₁.","Point-slope form: y−y₁ = m(x−x₁).","Parallel lines have equal slopes; perpendicular non-vertical lines satisfy m₁m₂ = −1."],
    "Differentiation":["The derivative is the limiting rate of change: f′(x) = lim(h→0)[f(x+h)−f(x)]/h.","Power rule: d(xⁿ)/dx = nxⁿ⁻¹; d(sin x)/dx = cos x; d(cos x)/dx = −sin x.","Chain rule: d[f(g(x))]/dx = f′(g(x))g′(x)."],
    "Applications of Derivatives":["A stationary point occurs where f′(x)=0 or the derivative is undefined.","If f′ changes from positive to negative, a local maximum may occur; negative to positive indicates a local minimum.","The derivative gives slope; the tangent at x=a is y−f(a)=f′(a)(x−a)."],
    "Integration":["∫xⁿdx = xⁿ⁺¹/(n+1)+C for n≠−1; ∫eˣdx=eˣ+C.","Integration by parts: ∫u dv = uv − ∫v du.","For definite integrals, ∫ₐᵇ f(x)dx = F(b)−F(a), where F′=f."],
    "Probability":["For equally likely outcomes, P(A)=n(A)/n(S).","0 ≤ P(A) ≤ 1; P(A′)=1−P(A).","For independent events, P(A∩B)=P(A)P(B)."]
  }
};
function render(){
 const cls=classFilter.value,sub=subjectFilter.value,q=searchInput.value.trim().toLowerCase();
 const chapters=STUDY_NOTES[cls][sub]||[];
 const filtered=chapters.filter(c=>c[0].toLowerCase().includes(q)||c[1].toLowerCase().includes(q));
 grid.innerHTML='';
 if(!filtered.length){grid.innerHTML='<div class="no-results">No chapters found. Try another search term.</div>';return;}
 filtered.forEach(([name,topics],i)=>{
  const card=document.createElement('article');card.className='chapter-card';
  card.innerHTML=`<div class="chapter-top"><span class="chapter-number">CHAPTER ${chapters.indexOf(chapters.find(x=>x[0]===name))+1}</span><span class="chapter-icon">${icons[sub]}</span></div><h3>${escapeHTML(name)}</h3><p>${escapeHTML(topics)}</p><button class="read-link" type="button">Read revision notes ↗</button>`;
  card.querySelector('button').addEventListener('click',()=>openNote(cls,sub,name,topics));
  grid.appendChild(card);
 });
 document.getElementById('chapterCount').textContent=Object.values(STUDY_NOTES).reduce((n,cl)=>n+Object.values(cl).reduce((a,arr)=>a+arr.length,0),0);
}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function openNote(cls,sub,name,summary){
 selectedChapter={cls,sub,name,summary};
 document.getElementById('modalMeta').textContent=`CLASS ${cls} • ${sub.toUpperCase()}`;
 document.getElementById('modalTitle').textContent=name;
 const points=(topicDetails[sub]&&topicDetails[sub][name])||[
 `Focus on the key ideas in ${name} and understand the definitions before memorising results.`,
 `Write important laws, principles and standard formulae in a separate revision sheet.`,
 `Practise textbook solved examples and exercise questions, showing each step clearly.`,
 `Check units, signs, diagrams and final statements in numerical answers.`
 ];
 document.getElementById('modalContent').innerHTML=`<h3>Chapter overview</h3><p>${escapeHTML(summary)}.</p><h3>Quick revision notes</h3><ul>${points.map(p=>`<li>${escapeHTML(p)}</li>`).join('')}</ul><h3>Study checklist</h3><ul><li>Read the relevant Balbharati textbook section.</li><li>Make a one-page summary of definitions, laws and formulae.</li><li>Solve textbook examples and at least one practice set.</li><li>Revise mistakes and unclear concepts with your teacher.</li></ul><div class="formula">Tip: Try active recall — close the book and explain the concept in your own words.</div>`;
 modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
classFilter.addEventListener('change',render);subjectFilter.addEventListener('change',()=>{tabs.forEach(t=>t.classList.toggle('active',t.dataset.subject===subjectFilter.value));render();});searchInput.addEventListener('input',render);
tabs.forEach(t=>t.addEventListener('click',()=>{subjectFilter.value=t.dataset.subject;tabs.forEach(x=>x.classList.toggle('active',x===t));render();}));
document.getElementById('modalClose').addEventListener('click',closeModal);document.getElementById('doneReading').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});document.getElementById('printNote').addEventListener('click',()=>window.print());
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('show'));
document.querySelectorAll('.nav-link').forEach(a=>a.addEventListener('click',()=>document.getElementById('sidebar').classList.remove('show')));
const taskForm=document.getElementById('taskForm'),taskInput=document.getElementById('taskInput'),taskList=document.getElementById('taskList');
let tasks=[];try{tasks=JSON.parse(localStorage.getItem('studyhubTasks')||'[]')}catch(e){tasks=[]}
function saveTasks(){localStorage.setItem('studyhubTasks',JSON.stringify(tasks));renderTasks()}
function renderTasks(){taskList.innerHTML='';if(!tasks.length){taskList.innerHTML='<p class="empty-state">No tasks yet. Add your first study task!</p>';return;}tasks.forEach((task,i)=>{const row=document.createElement('label');row.className='task-item'+(task.done?' done':'');row.innerHTML=`<input type="checkbox" ${task.done?'checked':''}><span>${escapeHTML(task.text)}</span><button type="button" class="delete-task" aria-label="Delete task">✕</button>`;row.querySelector('input').addEventListener('change',e=>{tasks[i].done=e.target.checked;saveTasks()});row.querySelector('button').addEventListener('click',()=>{tasks.splice(i,1);saveTasks()});taskList.appendChild(row);});}
taskForm.addEventListener('submit',e=>{e.preventDefault();const text=taskInput.value.trim();if(!text)return;tasks.push({text,done:false});taskInput.value='';saveTasks()});
render();renderTasks();
