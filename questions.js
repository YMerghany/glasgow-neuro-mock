/*
 * The paper. Replace this file to change the mock; nothing else needs to change.
 *
 * SAMPLE PAPER: these ten questions are placeholders for testing the page.
 * They must be replaced with the committee's reviewed questions before the event.
 *
 * Each question:
 *   stem     the question text. Leave a blank line between paragraphs.
 *            Lines written as  Label | value | range  become a small table,
 *            and a line ending in ":" just above them becomes its heading.
 *   options  two to five options, lettered A to E, shown in this order.
 *   answer   the letter of the correct option.
 *   rationale_correct / rationale_distractors / summary   the explanation
 *            shown in the review after submitting.
 *   group    optional. Questions sharing a group are scored together in the
 *            "By topic" bars of the review. Never shown during the exam.
 *   topic    optional. A short label shown in the review only.
 *   image / image_caption   optional. A file in the images folder.
 *
 * Change `id` whenever the questions change, so nobody resumes an old attempt.
 */
window.MOCK_PAPER = {
  id: "gn-mock-sample-v1",
  title: "Glasgow Neuro Mock",
  durationMinutes: 15,
  sample: true,

  // Collecting results. resultsUrl is the Google Sheet web app address that
  // receives each finished attempt. Empty it to keep everything on the device.
  collectEmail: true,
  resultsUrl:
    "https://script.google.com/macros/s/AKfycbyUSkH91YpX2_hSQHWi_1SpAXEQYM3kw9ndkeM5IdoxwDsoVd7O5ddz4zBK87pKOMvA/exec",

  // Asked after submitting and before the score is shown.
  //   type "rating": a scale from min to max.   type "text": a comment box.
  feedback: [
    {
      id: "goat",
      type: "rating",
      label: "How much is Yassien the GOAT?",
      min: 1,
      max: 5,
      lowLabel: "Not at all",
      highLabel: "Absolute GOAT",
    },
  ],
  questions: [
    {
      type: "sba",
      group: "Vascular",
      topic: "Acute ischaemic stroke",
      stem: "A 68-year-old man is brought to the emergency department with sudden weakness of the right arm and difficulty finding words. His wife saw the symptoms begin 90 minutes ago. His blood pressure is 158/90 mmHg and capillary glucose is 6.2 mmol/L.\n\nA CT scan of the head shows no haemorrhage.\n\nWhich is the most appropriate next step in his management?",
      options: {
        A: "Aspirin 300 mg orally",
        B: "Intravenous alteplase",
        C: "Urgent carotid endarterectomy",
        D: "Clopidogrel 75 mg orally",
        E: "Apixaban 5 mg orally",
      },
      answer: "B",
      rationale_correct:
        "He has a disabling ischaemic stroke with a clear onset time inside the 4.5 hour window and haemorrhage has been excluded, so he should be offered intravenous thrombolysis without delay.",
      rationale_distractors: {
        A: "Aspirin is given for ischaemic stroke, but after thrombolysis it is withheld for 24 hours because of the bleeding risk.",
        C: "Carotid endarterectomy is secondary prevention for significant symptomatic carotid stenosis, considered once the patient is stable.",
        D: "Clopidogrel is long-term secondary prevention and does nothing to restore flow in the acute phase.",
        E: "Anticoagulation is for stroke with atrial fibrillation and is started later, not in the first hours.",
      },
      summary:
        "Ischaemic stroke with a known onset under 4.5 hours and no haemorrhage on CT: thrombolyse first, antiplatelets after 24 hours.",
    },
    {
      type: "sba",
      group: "Vascular",
      topic: "Subarachnoid haemorrhage",
      stem: "A 45-year-old woman attends the emergency department with a headache that reached its worst within seconds while she was lifting a box 14 hours ago. She describes it as the worst headache of her life and has mild neck stiffness. Neurological examination is otherwise normal.\n\nA CT scan of the head performed 13 hours after onset is reported as normal.\n\nWhich is the most appropriate next investigation?",
      options: {
        A: "No further investigation; discharge with analgesia",
        B: "Lumbar puncture",
        C: "MRI of the cervical spine",
        D: "Electroencephalography",
        E: "Temporal artery ultrasound",
      },
      answer: "B",
      rationale_correct:
        "A thunderclap headache is a subarachnoid haemorrhage until proven otherwise. CT is very sensitive in the first 6 hours but less so afterwards, so a normal scan at 13 hours does not exclude it. A lumbar puncture at least 12 hours after onset looks for xanthochromia.",
      rationale_distractors: {
        A: "A normal CT this late leaves a meaningful chance of a missed bleed, and a missed aneurysm can rebleed fatally.",
        C: "Nothing here points to the cervical cord; neck stiffness reflects meningeal irritation by blood.",
        D: "EEG is used for seizures and encephalopathy and has no role in thunderclap headache.",
        E: "Giant cell arteritis causes a subacute headache in people over 50, not a headache that peaks in seconds.",
      },
      summary:
        "Thunderclap headache with a normal CT more than 6 hours after onset: lumbar puncture at 12 hours or later for xanthochromia.",
    },
    {
      type: "sba",
      group: "Localisation",
      topic: "Visual field defects",
      stem: "A 38-year-old woman reports bumping into door frames on both sides over the past few months. She has also had irregular periods and headaches. Her visual fields are shown.\n\nWhere is the lesion most likely to be?",
      image: "images/visual-fields.svg",
      image_caption: "Visual fields. Shaded areas are not seen.",
      options: {
        A: "Left optic nerve",
        B: "Optic chiasm",
        C: "Right optic tract",
        D: "Left temporal optic radiation",
        E: "Right occipital cortex",
      },
      answer: "B",
      rationale_correct:
        "The outer half of each field is lost: a bitemporal hemianopia. Fibres from the nasal half of each retina, which see the temporal fields, cross at the chiasm. A pituitary tumour pressing up on the chiasm fits with the menstrual change and headaches.",
      rationale_distractors: {
        A: "An optic nerve lesion causes visual loss in one eye only.",
        C: "A lesion behind the chiasm causes a homonymous defect: the same side of the field in both eyes.",
        D: "The temporal radiation (Meyer's loop) lesion causes a homonymous upper quadrant defect on the opposite side.",
        E: "An occipital lesion causes a homonymous hemianopia on the opposite side, often with macular sparing.",
      },
      summary:
        "Bitemporal hemianopia localises to the optic chiasm; think pituitary tumour.",
    },
    {
      type: "sba",
      group: "Infection and inflammation",
      topic: "CSF interpretation",
      stem: "A 19-year-old student has a 24-hour history of fever, severe headache, photophobia and neck stiffness. After a CT scan, a lumbar puncture is performed.\n\nCerebrospinal fluid:\nAppearance | Turbid | Clear\nWhite cells | 2400 per mm3, mostly neutrophils | under 5\nProtein | 2.8 g/L | 0.15 to 0.45\nGlucose | 1.1 mmol/L | over 60% of plasma\nPlasma glucose | 5.8 mmol/L\n\nWhich is the most likely diagnosis?",
      options: {
        A: "Bacterial meningitis",
        B: "Viral meningitis",
        C: "Tuberculous meningitis",
        D: "Subarachnoid haemorrhage",
        E: "Guillain-Barré syndrome",
      },
      answer: "A",
      rationale_correct:
        "Turbid fluid with a very high neutrophil count, high protein and a glucose far below 60% of plasma is the picture of bacterial meningitis.",
      rationale_distractors: {
        B: "Viral meningitis gives clear fluid with a modest lymphocyte count, normal or slightly raised protein and normal glucose.",
        C: "Tuberculous meningitis has a slower onset with a lymphocyte predominance; protein is high and glucose low, but not with thousands of neutrophils.",
        D: "Subarachnoid haemorrhage gives blood-stained fluid with xanthochromia, not a neutrophil pleocytosis with low glucose.",
        E: "Guillain-Barré syndrome gives high protein with a normal cell count, and does not present with fever and meningism.",
      },
      summary:
        "Neutrophils, high protein and low glucose in the CSF mean bacterial meningitis.",
    },
    {
      type: "sba",
      group: "Neuromuscular",
      topic: "Guillain-Barré syndrome",
      stem: "A 32-year-old man has had five days of progressive weakness that began in his feet and now affects his thighs and hands. He had a diarrhoeal illness two weeks ago. On examination he has symmetrical weakness and absent ankle and knee reflexes.\n\nWhich bedside measurement is most important to monitor regularly?",
      options: {
        A: "Forced vital capacity",
        B: "Peak expiratory flow rate",
        C: "Oxygen saturation",
        D: "Glasgow Coma Scale score",
        E: "Capillary blood glucose",
      },
      answer: "A",
      rationale_correct:
        "This is Guillain-Barré syndrome. Respiratory muscle weakness can develop quickly, and a falling forced vital capacity is the earliest reliable warning that ventilatory support will be needed.",
      rationale_distractors: {
        B: "Peak flow measures airway calibre, as in asthma, and does not track respiratory muscle strength.",
        C: "Oxygen saturation falls late; by then the patient is already in respiratory failure.",
        D: "Consciousness is not affected in Guillain-Barré syndrome.",
        E: "Glucose is not disturbed by the condition.",
      },
      summary:
        "In Guillain-Barré syndrome, measure forced vital capacity regularly; do not wait for saturations to drop.",
    },
    {
      type: "sba",
      group: "Neuromuscular",
      topic: "Myasthenia gravis",
      stem: "A 28-year-old woman has six weeks of double vision and drooping eyelids that are worse in the evening. She tires while chewing towards the end of a meal. On examination, her ptosis worsens on sustained upward gaze. Reflexes and sensation are normal.\n\nWhich antibody is most likely to be found?",
      options: {
        A: "Anti-acetylcholine receptor",
        B: "Anti-voltage-gated calcium channel",
        C: "Anti-GQ1b",
        D: "Anti-aquaporin-4",
        E: "Anti-NMDA receptor",
      },
      answer: "A",
      rationale_correct:
        "Fatigable ptosis, diplopia and bulbar weakness with normal reflexes describe myasthenia gravis, where antibodies block the acetylcholine receptor on the muscle side of the neuromuscular junction.",
      rationale_distractors: {
        B: "These are found in Lambert-Eaton syndrome, where strength briefly improves with effort, reflexes are reduced and there are autonomic symptoms.",
        C: "These mark Miller Fisher syndrome: ophthalmoplegia, ataxia and absent reflexes.",
        D: "These are found in neuromyelitis optica, which causes optic neuritis and long spinal cord lesions.",
        E: "These cause an encephalitis with psychiatric symptoms, seizures and movement disorder.",
      },
      summary:
        "Weakness that fatigues with use and spares reflexes is myasthenia gravis: anti-acetylcholine receptor antibodies.",
    },
    {
      type: "sba",
      group: "Movement and seizures",
      topic: "Parkinson's disease",
      stem: "A 66-year-old joiner has a resting tremor of the right hand, slowness and stiffness that have developed over a year. He now struggles to fasten buttons and has had to cut back at work. A specialist diagnoses Parkinson's disease.\n\nWhich is the most appropriate first-line treatment?",
      options: {
        A: "Co-careldopa",
        B: "Ropinirole",
        C: "Rasagiline",
        D: "Amantadine",
        E: "Propranolol",
      },
      answer: "A",
      rationale_correct:
        "His motor symptoms are affecting his quality of life. In that situation levodopa (with a decarboxylase inhibitor, as in co-careldopa) is offered first because it gives the greatest improvement in motor symptoms.",
      rationale_distractors: {
        B: "A dopamine agonist is an option when symptoms are not yet affecting quality of life; it improves motor symptoms less and causes more impulse control problems and sleepiness.",
        C: "A monoamine oxidase B inhibitor is also an option for milder symptoms, with a smaller motor benefit.",
        D: "Amantadine is mainly used later, for dyskinesia.",
        E: "Propranolol is used for essential tremor, which is an action tremor, not a resting one.",
      },
      summary:
        "Parkinson's disease with motor symptoms that affect quality of life: start levodopa.",
    },
    {
      type: "sba",
      group: "Infection and inflammation",
      topic: "Giant cell arteritis",
      stem: "A 74-year-old woman has two weeks of a new right-sided headache, scalp tenderness when brushing her hair and jaw pain while chewing. She has no visual symptoms. Her ESR is 82 mm/hour.\n\nWhich is the most appropriate immediate management?",
      options: {
        A: "Arrange a temporal artery biopsy and await the result",
        B: "Start high-dose oral prednisolone",
        C: "Start naproxen",
        D: "Give sumatriptan",
        E: "Arrange an urgent CT scan of the head",
      },
      answer: "B",
      rationale_correct:
        "The picture is giant cell arteritis. High-dose steroid is started straight away on clinical suspicion to prevent irreversible visual loss; confirmation by biopsy or ultrasound follows and must not delay treatment.",
      rationale_distractors: {
        A: "A biopsy remains useful for a couple of weeks after steroids are started, so waiting for it only risks her sight.",
        C: "An anti-inflammatory painkiller does not treat the arteritis or protect vision.",
        D: "Sumatriptan treats migraine; a new headache over the age of 50 with jaw claudication is not migraine.",
        E: "A CT scan will not show arteritis and delays treatment.",
      },
      summary:
        "Suspected giant cell arteritis: steroids now, tests after.",
    },
    {
      type: "sba",
      group: "Movement and seizures",
      topic: "Status epilepticus",
      stem: "A 24-year-old man with known epilepsy has been having a generalised tonic-clonic seizure for seven minutes in the emergency department. His airway is supported, he is on high-flow oxygen and intravenous access has been secured. Capillary glucose is 5.4 mmol/L.\n\nWhich drug should be given first?",
      options: {
        A: "Intravenous lorazepam",
        B: "Intravenous phenytoin",
        C: "Intravenous levetiracetam",
        D: "Rectal diazepam",
        E: "Intravenous thiopental",
      },
      answer: "A",
      rationale_correct:
        "A convulsive seizure lasting more than five minutes is treated as status epilepticus. With intravenous access in place, the first-line drug is an intravenous benzodiazepine: lorazepam.",
      rationale_distractors: {
        B: "Phenytoin is a second-line option if seizures continue after two doses of benzodiazepine.",
        C: "Levetiracetam is also a second-line option, not the first drug.",
        D: "Rectal diazepam or buccal midazolam is used when there is no intravenous access, such as in the community.",
        E: "Anaesthetic agents are for refractory status, given with intensive care support.",
      },
      summary:
        "Status epilepticus with a cannula in: intravenous lorazepam first, then a second-line anti-seizure drug.",
    },
    {
      type: "sba",
      group: "Localisation",
      topic: "Third nerve palsy",
      stem: "A 52-year-old woman develops a sudden severe headache. On examination her right eye rests in a down and out position, the right eyelid droops and the right pupil is dilated and does not react to light.\n\nWhich is the most likely cause?",
      options: {
        A: "Posterior communicating artery aneurysm",
        B: "Diabetic microvascular ischaemia",
        C: "Myasthenia gravis",
        D: "Horner's syndrome",
        E: "Multiple sclerosis",
      },
      answer: "A",
      rationale_correct:
        "This is a third nerve palsy that involves the pupil. The pupil fibres run on the outside of the nerve, so they are affected early by compression. A painful pupil-involving third nerve palsy is a posterior communicating artery aneurysm until proven otherwise.",
      rationale_distractors: {
        B: "Microvascular ischaemia affects the core of the nerve and usually spares the pupil.",
        C: "Myasthenia never affects the pupil, and it fluctuates through the day.",
        D: "Horner's syndrome gives a small pupil with only mild ptosis and normal eye movements.",
        E: "Multiple sclerosis more often causes internuclear ophthalmoplegia, and it would not explain a sudden severe headache.",
      },
      summary:
        "A painful third nerve palsy with a dilated pupil is a surgical cause: image urgently for an aneurysm.",
    },
  ],
};
