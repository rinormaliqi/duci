export const surgeon = {
  name:    { first: 'Shkelzen', last: 'Duci', full: 'Shkelzen Duci' },
  title:   'Plastic & Reconstructive Surgeon',
  location: 'Pristina, Kosovo',
  email:   'contact@shkelzenduci.com',
  tagline: 'Listening first. Operating with care.',
  bio: [
    'Dr. Shkelzen Duci approaches every patient the way a documentarian approaches a subject — with patience, curiosity, and a deep respect for what already exists.',
    'Trained across Europe\'s leading surgical institutions, he has spent fifteen years developing a practice that puts the individual above any ideal. He does not impose. He listens, understands, and then acts — with precision and restraint.',
    'His work spans facial refinement, body contouring, breast surgery, reconstructive procedures, and hand surgery. In every case, the measure of success is simple: the patient looks and feels like themselves, only more at ease.',
  ],
  stats: [
    { value: '15', suffix: '+', label: 'Years in practice' },
    { value: '2000', suffix: '+', label: 'Procedures' },
    { value: '6', suffix: '', label: 'Specialties' },
  ],
}

export const timeline = [
  { year: '2004', title: 'Medical Degree', body: 'Faculty of Medicine, University of Pristina. Graduated with distinction.' },
  { year: '2009', title: 'Surgical Residency', body: 'Five-year residency at University Clinical Centre of Kosovo.' },
  { year: '2012', title: 'Fellowship — Vienna', body: 'Advanced plastic & reconstructive surgery fellowship, Austria.' },
  { year: '2014', title: 'Fellowship — Paris & Milan', body: 'Specialised aesthetic surgery training under European masters.' },
  { year: '2016', title: 'Consultant Surgeon', body: 'Appointed Consultant at UCCK. Founded private practice.' },
  { year: '2020', title: 'Published & Speaking', body: 'Invited speaker, European Society of Plastic Surgeons. Published research on rhinoplasty.' },
  { year: 'Today', title: 'Private Practice', body: 'Exclusive private practice — reconstructive excellence and personal aesthetic care.' },
]

export const specialties = [
  {
    id: 'facial', number: '01', name: 'Facial Aesthetics',
    headline: 'The face tells a story. Dr. Duci ensures it tells yours.',
    desc: 'Rhinoplasty, blepharoplasty, facelifts, brow lifts — each planned in harmony with the patient\'s natural structure.',
    procedures: ['Rhinoplasty', 'Blepharoplasty', 'Facelift', 'Brow Lift', 'Otoplasty', 'Chin Augmentation'],
  },
  {
    id: 'body', number: '02', name: 'Body Contouring',
    headline: 'Sculpting form in harmony with the body\'s own logic.',
    desc: 'Abdominoplasty, liposuction, and body lift procedures designed to sculpt and restore — not transform.',
    procedures: ['Abdominoplasty', 'Liposuction', 'Body Lift', 'Arm Lift', 'Thigh Lift'],
  },
  {
    id: 'breast', number: '03', name: 'Breast Surgery',
    headline: 'Proportion, balance, and the patient\'s own sense of self.',
    desc: 'Augmentation, reduction, mastopexy, and reconstruction — tailored to the individual in every sense.',
    procedures: ['Augmentation', 'Reduction', 'Mastopexy', 'Reconstruction', 'Implant Revision'],
  },
  {
    id: 'reconstructive', number: '04', name: 'Reconstructive Surgery',
    headline: 'Restoring what was lost. Rebuilding what matters.',
    desc: 'Post-oncology, trauma repair, congenital corrections — procedures where function and form are equally vital.',
    procedures: ['Post-Oncology', 'Trauma Repair', 'Congenital', 'Scar Revision', 'Skin Grafts'],
  },
  {
    id: 'hand', number: '05', name: 'Hand Surgery',
    headline: 'Microsurgical precision where function meets form.',
    desc: 'Nerve repair, tendon reconstruction, and microsurgical procedures restoring full use of the hand.',
    procedures: ['Nerve Repair', 'Tendon Surgery', 'Replantation', 'Dupuytren\'s', 'Carpal Tunnel'],
  },
  {
    id: 'nonsurgical', number: '06', name: 'Non-Surgical',
    headline: 'Refined results. Without the operating table.',
    desc: 'Injectables, fillers, and minimally invasive treatments — carefully chosen, carefully placed.',
    procedures: ['Botulinum Toxin', 'Dermal Fillers', 'Thread Lift', 'PRP Therapy', 'Chemical Peels'],
  },
]

export const philosophy = {
  quote: 'The best surgery is the one nobody notices. What remains is simply a person who looks like themselves — and feels it.',
  pillars: [
    { title: 'Listen first', body: 'Every decision begins with understanding — not just the desired outcome, but the person behind it.' },
    { title: 'Natural above all', body: 'The finest result is one that looks and moves like the patient. Enhancement through subtlety.' },
    { title: 'Restraint as mastery', body: 'Knowing what not to do is the mark of a great surgeon. Less, done right, always wins.' },
  ],
}

// Gallery: warm gradient placeholders — replace src with real photo paths
export const gallery = [
  { id: 1, cat: 'Rhinoplasty',    label: 'Facial Balance',      g: 'linear-gradient(145deg,#c4936a 0%,#8a5c3c 100%)' },
  { id: 2, cat: 'Body Contour',   label: 'Natural Form',        g: 'linear-gradient(155deg,#b07856 0%,#6b3d26 100%)' },
  { id: 3, cat: 'Blepharoplasty', label: 'Rested & Renewed',    g: 'linear-gradient(135deg,#c9a882 0%,#8a6242 100%)' },
  { id: 4, cat: 'Breast Lift',    label: 'Restored Silhouette', g: 'linear-gradient(150deg,#b89070 0%,#7a4e30 100%)' },
  { id: 5, cat: 'Facelift',       label: 'Quiet Rejuvenation',  g: 'linear-gradient(140deg,#d4a880 0%,#965840 100%)' },
  { id: 6, cat: 'Reconstruction', label: 'New Beginning',       g: 'linear-gradient(160deg,#bfa07a 0%,#7a5038 100%)' },
]
