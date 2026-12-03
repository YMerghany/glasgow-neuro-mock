/*
 * The paper. Replace this file to change the mock; nothing else needs to change.
 *
 * 50 questions in shuffled order. The comment above each question says
 * which set it came from and its number in that set.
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
  id: "gn-mock-2026-v1",
  title: "Glasgow Neuro Mock",
  durationMinutes: 60,

  // Collecting results. resultsUrl is the Google Sheet web app address that
  // receives each finished attempt. Empty it to keep everything on the device.
  collectEmail: true,
  resultsUrl:
    "https://script.google.com/macros/s/AKfycbyUSkH91YpX2_hSQHWi_1SpAXEQYM3kw9ndkeM5IdoxwDsoVd7O5ddz4zBK87pKOMvA/exec",

  // Asked under the email box on the start screen. The student must choose
  // Yes or No to start. The answer goes to the results sheet in a column
  // named "Feedback: " followed by sheetLabel.
  consent: {
    question:
      "Do you consent to the use of your answers for research or service evaluation purposes? (All your results will be anonymised.)",
    sheetLabel: "Consent for research or service evaluation",
  },

  // Asked after submitting and before the score is shown.
  //   type "rating": a scale from min to max.   type "text": a comment box.
  //   Ratings must be answered to see the score. Text boxes are optional
  //   unless they say required: true; a required box tells the student to
  //   type N/A if they have nothing to say.
  //   heading: optional, shown above the question to start a new section.
  //   Each label becomes a column in the results sheet, so keep them different.
  feedback: [
    {
      id: "conf_before_gi",
      type: "rating",
      heading:
        "Rate your confidence in each topic BEFORE sitting this mock, from 1 (very poor) to 5 (very high)",
      label: "Gastroenterology, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_renal",
      type: "rating",
      label: "Renal, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_before_endo",
      type: "rating",
      label: "Endocrinology, before the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_gi",
      type: "rating",
      heading:
        "Rate your confidence in each topic AFTER sitting this mock, from 1 (very poor) to 5 (very high)",
      label: "Gastroenterology, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_renal",
      type: "rating",
      label: "Renal, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "conf_after_endo",
      type: "rating",
      label: "Endocrinology, after the mock",
      lowLabel: "Very poor",
      highLabel: "Very high",
    },
    {
      id: "useful",
      type: "rating",
      heading: "About the mock",
      label: "How useful was this mock for your Year 2 exam preparation?",
      lowLabel: "Not useful",
      highLabel: "Very useful",
    },
    {
      id: "difficulty",
      type: "rating",
      label: "How did you find the overall difficulty?",
      lowLabel: "Very easy",
      highLabel: "Very hard",
    },
    {
      id: "time_allowed",
      type: "rating",
      label: "How did you find the time allowed (60 minutes for 50 questions)?",
      lowLabel: "Very low",
      highLabel: "Very comfortable",
    },
    {
      id: "reflects_teaching",
      type: "rating",
      label: "How well did the questions reflect what you've been taught in Year 2?",
      lowLabel: "Not at all",
      highLabel: "Very closely",
    },
    {
      id: "unclear_questions",
      type: "text",
      heading: "Anything to tell us?",
      label:
        "Were any questions unclear, or do you think an answer is wrong? Please give the question number.",
    },
    {
      id: "topics_next",
      type: "text",
      label: "Any topics you'd like Glasgow Neuro to cover next?",
    },
    {
      id: "other_comments",
      type: "text",
      label: "Any other comments?",
    },
  ],
  questions: [
    // 1. GI set A, Q4
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Blood supply of the stomach",
      stem: "A 55-year-old man undergoes surgery for a gastric tumour located along the lesser curvature of the stomach. During the procedure, a vessel arising directly from the coeliac trunk is ligated.\n\nWhich artery has most likely been ligated?",
      options: {
        A: "Right gastric artery",
        B: "Short gastric artery",
        C: "Left gastric artery",
        D: "Left gastro-omental artery",
        E: "Right gastro-omental artery",
      },
      answer: "C",
      rationale_correct:
        "The left gastric artery typically arises directly from the coeliac trunk, and supplies the lesser curvature of the stomach. It anastomoses with the right gastric artery, which usually arises from the proper hepatic artery.",
      rationale_distractors: {
        A: "The right gastric artery also runs along the lesser curvature, which makes it tempting, but it usually arises from the proper hepatic artery and not directly from the coeliac trunk.",
        B: "The short gastric arteries are branches of the splenic artery. They supply the fundus, not the lesser curvature.",
        D: "The left gastro-omental artery is a branch of the splenic artery and runs along the greater curvature.",
        E: "The right gastro-omental artery is a branch of the gastroduodenal artery and runs along the greater curvature.",
      },
    },

    // 2. Endo set B, Q5
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Cushing syndrome",
      stem: "A 48-year-old woman presents with progressive weight gain, hypertension, proximal muscle weakness, easy bruising, and newly diagnosed diabetes mellitus. Physical examination reveals central obesity, facial plethora, and purple abdominal striae. Serum cortisol remains elevated following a low-dose dexamethasone suppression test.\n\nWhich mechanism most directly contributes to the development of hyperglycaemia in this patient?",
      options: {
        A: "Autoimmune destruction of pancreatic β cells",
        B: "Increased insulin receptor sensitivity in skeletal muscle",
        C: "Increased hepatic gluconeogenesis and peripheral insulin resistance",
        D: "Reduced glucagon production from α cells",
        E: "Increased GLUT4 translocation to the cell membrane",
      },
      answer: "C",
      rationale_correct:
        "This patient has Cushing syndrome, characterised by excess cortisol. Excess cortisol causes hyperglycaemia through two key mechanisms, increased hepatic gluconeogenesis and peripheral insulin resistance. The combination of the two increases blood glucose levels and can lead to steroid-induced diabetes.",
      rationale_distractors: {
        A: "Autoimmune destruction of β cells is the cause of type 1 diabetes. It would fit a young, slim patient with weight loss and ketosis, not weight gain, striae and a cortisol that fails to suppress.",
        B: "More sensitive insulin receptors would move more glucose into muscle and lower the blood glucose. Cortisol does the opposite and makes muscle resistant to insulin.",
        D: "Less glucagon would lower the blood glucose, because glucagon drives the liver to release glucose. Cortisol supports the action of glucagon and does not reduce it.",
        E: "Moving GLUT4 to the cell membrane is how insulin gets glucose into muscle and fat, so more of it would lower the blood glucose. Cortisol reduces this response.",
      },
    },

    // 3. Nephro set, Q1
    {
      type: "sba",
      group: "Renal",
      topic: "Renal stones",
      stem: "A 58-year-old woman has had four urinary tract infections in the past year, each growing Proteus mirabilis. She now has a dull ache in her left loin. Her urine pH is 7.5. A computed tomography (CT) scan shows a large branched stone filling the left renal pelvis and calyces.\n\nWhat is the most likely composition of the stone?",
      options: {
        A: "Calcium oxalate",
        B: "Calcium phosphate",
        C: "Cystine",
        D: "Struvite",
        E: "Uric acid",
      },
      answer: "D",
      rationale_correct:
        "Proteus makes urease, which splits urea into ammonia. The ammonia makes the urine alkaline, and in alkaline urine magnesium ammonium phosphate (struvite) precipitates. Because the infection keeps coming back, the stone keeps growing until it fills the pelvis and calyces as a branched staghorn stone. Recurrent infection with a urea-splitting organism, alkaline urine and a staghorn shape together point to struvite.",
      rationale_distractors: {
        A: "This is the commonest stone overall, so it is the tempting default, but it has no link to urea-splitting infection and rarely forms a staghorn. It would fit a first stone in a patient with high urinary calcium and envelope-shaped crystals on microscopy.",
        B: "Calcium phosphate also forms in alkaline urine and is often mixed into infection stones, but struvite is the component that marks urea-splitting infection. Calcium phosphate on its own would fit distal renal tubular acidosis or primary hyperparathyroidism.",
        C: "Cystine stones come from inherited cystinuria. They would fit a young patient with a family history of stones and flat hexagonal crystals in the urine.",
        E: "Uric acid stones need acidic urine, the opposite of this patient. They would fit a patient with gout, a urine pH of about 5 and a stone that is invisible on a plain radiograph.",
      },
    },

    // 4. Endo set C, Q5
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Acromegaly",
      stem: "You are shadowing a pathologist as he goes through slides from a pituitary adenoma. You note that the patient had hyperhidrosis and a prominent nose, and that his shoes and his ring no longer fit.\n\nThe pathologist asks, given the likely diagnosis, what treatment should be prescribed?",
      options: {
        A: "Octreotide",
        B: "Tamoxifen",
        C: "Hydrocortisone",
        D: "Cabergoline",
        E: "Risperidone",
      },
      answer: "A",
      rationale_correct:
        "The likely diagnosis is acromegaly. Octreotide is a somatostatin analogue used to treat acromegaly.",
      rationale_distractors: {
        B: "Tamoxifen is a selective oestrogen receptor modulator used for oestrogen receptor-positive breast cancer.",
        C: "Hydrocortisone is a glucocorticoid, which would not help the patient's acromegaly.",
        D: "Cabergoline is a dopamine agonist used to treat hyperprolactinaemia.",
        E: "Risperidone is an antipsychotic that works mainly by blocking D2 dopamine receptors.",
      },
    },

    // 5. GI set B, Q7
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Inguinal hernia",
      stem: "A 76-year-old man presents to his GP with a lump in his groin. The GP examines the lump and notes it protrudes more when the patient coughs. Taking into account the patient's age and the location of the lump, the GP makes a diagnosis of a direct inguinal hernia.\n\nThrough which structure has the patient's bowel travelled for this to be classed as a direct inguinal hernia?",
      options: {
        A: "Deep inguinal ring",
        B: "Femoral ring",
        C: "Femoral canal",
        D: "Hesselbach's triangle",
        E: "Processus vaginalis",
      },
      answer: "D",
      rationale_correct:
        "Direct hernias travel through Hesselbach's triangle. The boundaries of the triangle are: superolaterally, the inferior epigastric vessels; medially, the lateral edge of the rectus muscle; inferiorly, the inguinal ligament.",
      rationale_distractors: {
        A: "The deep inguinal ring is the route of an indirect hernia, which enters the inguinal canal lateral to the inferior epigastric vessels. It would fit a younger patient, or a hernia that runs down into the scrotum.",
        B: "The femoral ring is the entrance to the femoral canal, so bowel passing through it makes a femoral hernia. That lump lies below the inguinal ligament and is commoner in women.",
        C: "Bowel in the femoral canal is a femoral hernia, not an inguinal one. It would fit a lump below and lateral to the pubic tubercle, with a high risk of strangulation.",
        E: "A processus vaginalis that fails to close is the path of an indirect hernia, typically in children and young men. A direct hernia pushes straight through a weak posterior wall and does not follow it.",
      },
    },

    // 6. GI set A, Q10
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Jaundice",
      stem: "A 29-year-old woman presents with jaundice secondary to autoimmune haemolytic anaemia. Hepatic function and biliary drainage remain normal.\n\nWhich combination of urinary findings is most likely?",
      options: {
        A: "Increased bilirubin and reduced urobilinogen",
        B: "Increased bilirubin and increased urobilinogen",
        C: "Absent bilirubin and absent urobilinogen",
        D: "Increased bilirubin and absent urobilinogen",
        E: "Absent bilirubin and increased urobilinogen",
      },
      answer: "E",
      rationale_correct:
        "Haemolysis increases unconjugated bilirubin production. Because unconjugated bilirubin is albumin-bound, it cannot normally be filtered by the kidneys. More bilirubin is processed by the liver and delivered to the intestine, increasing urobilinogen formation and subsequent urinary excretion.",
      rationale_distractors: {
        A: "Bilirubin in the urine means conjugated bilirubin is leaking back into the blood, which does not happen in haemolysis. Bilirubin in the urine with a reduced urobilinogen would fit cholestasis, where less bile reaches the gut.",
        B: "This is the pattern of hepatocellular jaundice such as hepatitis. Conjugated bilirubin leaks into the blood and urine, and the damaged liver cannot clear the urobilinogen returning from the gut. Her liver function is normal.",
        C: "No bilirubin in the urine is right for an unconjugated jaundice, but urobilinogen does not disappear in haemolysis; it rises. Urobilinogen is absent only when no bilirubin reaches the gut, and then conjugated bilirubin appears in the urine.",
        D: "This is the pattern of complete biliary obstruction, with dark urine and pale stools. It would fit a stone in the common bile duct or a cancer of the head of the pancreas. Her biliary drainage is normal.",
      },
    },

    // 7. Endo set A, Q6
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Antithyroid drugs",
      stem: "A 29-year-old woman started carbimazole for Graves' disease five weeks ago. She attends with two days of fever, a severe sore throat and mouth ulcers. Her temperature is 38.9°C and her heart rate is 112 beats per minute.\n\nWhat is the single most appropriate immediate action?",
      options: {
        A: "Continue carbimazole and prescribe antibiotics",
        B: "Increase the carbimazole dose",
        C: "Reassure her and review in one week",
        D: "Stop carbimazole and check an urgent full blood count",
        E: "Switch carbimazole to propylthiouracil",
      },
      answer: "D",
      rationale_correct:
        "Carbimazole can cause agranulocytosis, a rare but life-threatening loss of neutrophils that usually appears in the first three months of treatment. Fever, sore throat and mouth ulcers are how it presents, so they are treated as agranulocytosis until a blood count proves otherwise. The drug is stopped straight away and a full blood count is checked the same day. If the neutrophil count is low she is admitted for broad-spectrum intravenous antibiotics. Every patient starting carbimazole is warned to stop the tablets and seek help if they develop these symptoms.",
      rationale_distractors: {
        A: "Continuing the drug that may be destroying her neutrophils risks overwhelming sepsis. Antibiotics may well be needed, but only after the carbimazole is stopped and the neutrophil count is known.",
        B: "Her symptoms are not from uncontrolled thyroid disease, so a higher dose would only add to the harm. A dose increase would be right for persistent thyrotoxic symptoms with a still-raised free thyroxine (T4) in a well patient.",
        C: "Most sore throats are viral, but that cannot be assumed in a patient on carbimazole. Reassurance is only safe once the neutrophil count has come back normal.",
        E: "Propylthiouracil can cause agranulocytosis too, and a patient who reacts to one drug may react to the other. It is the right choice in place of carbimazole in the first trimester of pregnancy.",
      },
    },

    // 8. Nephro set, Q8
    {
      type: "sba",
      group: "Renal",
      topic: "SGLT2 inhibitors",
      stem: "Which of the following statements best describes the mechanism of action of dapagliflozin?",
      options: {
        A: "Prevents glucose absorption in the colon",
        B: "Increases water excretion in the kidney by disrupting the concentration gradient",
        C: "Directly increases the glomerular filtration rate (GFR) by dilating the afferent arteriole",
        D: "Disrupts glucose reabsorption in the proximal convoluted tubule of the nephron",
        E: "Inhibits the ATP-sensitive potassium channel in the beta cells of the pancreas",
      },
      answer: "D",
      rationale_correct:
        "Dapagliflozin blocks the sodium-glucose co-transporter 2 (SGLT2) in the proximal convoluted tubule, which normally reabsorbs most of the filtered glucose. Glucose is lost in the urine and the blood glucose falls.",
      rationale_distractors: {
        A: "Glucose is absorbed in the small intestine through SGLT1, not in the colon. Dapagliflozin acts on SGLT2 in the kidney.",
        B: "This is how loop diuretics such as furosemide work. They block salt reabsorption in the loop of Henle, which removes the concentration gradient in the medulla.",
        C: "Prostaglandins are what dilate the afferent arteriole. Dapagliflozin does not; if anything it lowers the pressure in the glomerulus, which is part of how it protects the kidney.",
        E: "This is how sulfonylureas such as gliclazide work. Closing this channel makes the beta cell release insulin.",
      },
    },

    // 9. Endo set B, Q9
    {
      type: "sba",
      group: "Endocrinology",
      topic: "HbA1c",
      stem: "A 58-year-old man with Type 2 diabetes attends his annual review. His HbA1c has risen from 54 mmol/mol to 73 mmol/mol over the past year despite no significant change in medication. He reports that his home capillary glucose measurements over the last week have mostly been between 5 and 8 mmol/L. He recently completed a course of prednisolone for polymyalgia rheumatica 2 months ago.\n\nWhich statement best explains the difference between his current finger-prick glucose readings and his HbA1c result?",
      options: {
        A: "HbA1c reflects average glycaemic exposure over the last 3 months, whereas capillary glucose reflects glucose concentration at a single point in time",
        B: "HbA1c measures endogenous insulin production rather than glucose control",
        C: "Capillary glucose measurements are more accurate than HbA1c for assessing long-term diabetic complications",
        D: "HbA1c is only elevated in patients treated with insulin",
        E: "HbA1c primarily reflects glucose control during the previous 24 hours",
      },
      answer: "A",
      rationale_correct:
        "HbA1c measures the proportion of haemoglobin that has undergone non-enzymatic glycation. Because erythrocytes have a lifespan of approximately 120 days, HbA1c reflects average blood glucose concentrations over the preceding 8 to 12 weeks (about 3 months).",
      rationale_distractors: {
        B: "HbA1c is glycated haemoglobin and says nothing about how much insulin the pancreas makes. Endogenous insulin production is measured with C-peptide.",
        C: "It is the other way round. HbA1c is the measure that tracks the risk of long-term complications, while finger-prick readings are snapshots used for day-to-day decisions.",
        D: "Glycation depends on how much glucose the red cells have been exposed to, not on the treatment. HbA1c is raised in any poorly controlled diabetes and is used to make the diagnosis in people on no treatment at all.",
        E: "Red cells live for about 120 days, so HbA1c changes over weeks to months. The previous 24 hours are shown by finger-prick readings or a continuous glucose monitor.",
      },
    },

    // 10. GI set B, Q3
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Enteric hyperoxaluria",
      stem: "A patient with Crohn's disease undergoes resection of 120 cm of terminal ileum. Several months later they develop calcium oxalate renal stones.\n\nWhat is the most likely mechanism?",
      options: {
        A: "Increased calcium absorption",
        B: "Hyperparathyroidism",
        C: "Increased oxalate absorption due to fat malabsorption",
        D: "Increased urinary citrate excretion",
        E: "Increased vitamin D synthesis",
      },
      answer: "C",
      rationale_correct:
        "Unabsorbed fatty acids bind luminal calcium, leaving free oxalate available for absorption in the colon, causing hyperoxaluria and renal calculi.",
      rationale_distractors: {
        A: "Calcium absorption falls, not rises, because calcium is bound up with unabsorbed fatty acids in the gut. It is the oxalate left behind that is absorbed in excess.",
        B: "Hyperparathyroidism causes stones by raising the calcium in the blood and urine. It has no link to ileal resection, and it would come with a high serum calcium.",
        D: "Citrate in the urine protects against stones by binding calcium, so more of it would make stones less likely. Patients with chronic diarrhoea tend to have a low urinary citrate, which adds to their risk.",
        E: "Vitamin D is fat soluble, so its absorption falls when fat is malabsorbed. Excess vitamin D would fit sarcoidosis, where it raises the calcium in the urine.",
      },
    },

    // 11. GI set A, Q2
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Gastric motility",
      stem: "A patient undergoes surgery involving division of the vagal trunks supplying the stomach.\n\nWhich physiological process is most likely to be impaired following this procedure?",
      options: {
        A: "Receptive relaxation of the gastric fundus",
        B: "Secretin release in response to duodenal acid",
        C: "Gastric somatostatin release in response to low pH",
        D: "Gastric mucus production by prostaglandins",
        E: "Cholecystokinin release in response to fatty acids",
      },
      answer: "A",
      rationale_correct:
        "Receptive relaxation is mediated by a vagovagal reflex, which allows the stomach to accommodate ingested food without a major increase in intragastric pressure. Division of the vagus nerve would disrupt this reflex.",
      rationale_distractors: {
        B: "Secretin is released by S cells in the duodenum when they sense acid in the lumen. This is a local hormonal response and does not need the vagus.",
        C: "The D cells of the stomach sense acid directly and release somatostatin locally. Vagal activity suppresses somatostatin, so cutting the vagus would not impair its release.",
        D: "Prostaglandins are made locally in the gastric mucosa and act on neighbouring cells. Their effect on mucus is lost with non-steroidal anti-inflammatory drugs, not with vagotomy.",
        E: "Cholecystokinin is released by I cells in the duodenum and jejunum when they sense fatty acids and amino acids in the lumen. This does not depend on the vagus.",
      },
    },

    // 12. Endo set B, Q1
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Adrenal insufficiency",
      stem: "A 38-year-old woman presents with a 6-month history of fatigue, unintentional weight loss, nausea, and increasing skin darkening despite avoiding sun exposure. Examination reveals postural hypotension and hyperpigmentation of the palmar creases and buccal mucosa. Blood tests show hyponatraemia, hyperkalaemia, low morning cortisol, and markedly elevated ACTH.\n\nWhat is the most likely mechanism responsible for her skin pigmentation?",
      options: {
        A: "Increased cortisol stimulation of melanocytes",
        B: "Increased production of melanocyte-stimulating hormone",
        C: "Elevated aldosterone stimulating melanin synthesis",
        D: "Increased adrenal androgen production",
        E: "Chronic ultraviolet light exposure",
      },
      answer: "B",
      rationale_correct:
        "This patient has primary adrenal insufficiency (Addison's disease). Failure of the adrenal cortex leads to low cortisol and loss of negative feedback on the hypothalamus and pituitary, causing increased ACTH production. ACTH is derived from the precursor pro-opiomelanocortin (POMC), which is also cleaved to produce melanocyte-stimulating hormone (MSH). Elevated MSH stimulates melanocytes, causing hyperpigmentation.",
      rationale_distractors: {
        A: "Her cortisol is low, not high, and cortisol has no action on melanocytes. Pigmentation follows the rise in ACTH and related peptides that low cortisol causes.",
        C: "Aldosterone is low in primary adrenal insufficiency, which is why her sodium is low, her potassium is high and her blood pressure drops when she stands. It has no effect on melanin.",
        D: "Adrenal androgens fall when the adrenal cortex fails, and they do not darken the skin. Androgen excess would fit hirsutism, acne and irregular periods.",
        E: "She avoids the sun, and the darkening is in places the sun does not reach, such as the palmar creases and the inside of the mouth. Sun exposure would darken exposed skin only.",
      },
    },

    // 13. Nephro set, Q3
    {
      type: "sba",
      group: "Renal",
      topic: "Acute kidney injury",
      stem: "A 78-year-old woman takes regular ibuprofen for knee osteoarthritis. She has had three days of vomiting and diarrhoea and has drunk very little. She has dry mucous membranes and a blood pressure of 98/60 mmHg. Her creatinine is 192 µmol/L (reference 45-90); it was 78 µmol/L two months ago.\n\nBy which mechanism has the ibuprofen contributed to her acute kidney injury (AKI)?",
      options: {
        A: "Constriction of the afferent arteriole from loss of prostaglandins",
        B: "Dilatation of the efferent arteriole from loss of angiotensin II",
        C: "Direct toxic injury to proximal tubular cells",
        D: "Hypersensitivity reaction in the renal interstitium",
        E: "Obstruction of urine flow below the kidney",
      },
      answer: "A",
      rationale_correct:
        "When circulating volume is low, the kidney protects its filtration by making prostaglandins that hold the afferent arteriole open. Ibuprofen is a non-steroidal anti-inflammatory drug (NSAID) that blocks cyclo-oxygenase, so these prostaglandins are no longer made. The afferent arteriole constricts, glomerular perfusion falls and a pre-renal AKI follows. This is why NSAIDs are stopped during any dehydrating illness.",
      rationale_distractors: {
        B: "This is how angiotensin-converting enzyme (ACE) inhibitors and angiotensin receptor blockers lower filtration pressure. It would be the answer if she had just started ramipril, especially with renal artery stenosis.",
        C: "Direct injury to proximal tubular cells is the mechanism of aminoglycosides such as gentamicin. It would fit a rising creatinine after several days of gentamicin.",
        D: "NSAIDs can cause acute interstitial nephritis, but that is an allergic reaction unrelated to volume depletion. It would fit a rash, fever and eosinophilia one to two weeks after starting a new drug.",
        E: "Obstruction is a post-renal cause and is not an effect of NSAIDs. It would fit a man with prostatic enlargement, a palpable bladder and hydronephrosis on ultrasound.",
      },
    },

    // 14. Endo set C, Q3
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Phaeochromocytoma",
      stem: "A 17-year-old patient comes into clinic with headache, hypertension, palpitations and profuse sweating. Their blood tests show hyperglycaemia and their urine has raised metanephrines.\n\nWhat is the likely diagnosis?",
      options: {
        A: "Type 1 diabetes",
        B: "Type 2 diabetes",
        C: "Graves' disease",
        D: "Phaeochromocytoma",
        E: "Congenital adrenal hyperplasia",
      },
      answer: "D",
      rationale_correct:
        "A phaeochromocytoma produces excess catecholamines from the adrenal medulla. These are broken down to metanephrines, which can be measured in the urine. The key feature is episodes of hypertension and sweating.",
      rationale_distractors: {
        A: "Type 1 diabetes explains the hyperglycaemia but not the hypertension, the palpitations or the raised metanephrines. It would fit thirst, polyuria and weight loss.",
        B: "Type 2 diabetes is unusual at 17. It does not cause attacks of headache, sweating and palpitations, and it does not raise metanephrines.",
        C: "Graves' disease also causes palpitations and sweating, which makes it tempting, but the metanephrines are normal. It would fit weight loss, tremor, a goitre and eye signs, with a suppressed TSH.",
        E: "Congenital adrenal hyperplasia is a fault in cortisol synthesis. It would fit salt loss in infancy or early signs of androgen excess, not attacks of headache and sweating with raised metanephrines.",
      },
    },

    // 15. GI set B, Q8
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Crohn's disease",
      stem: "A colectomy specimen from a patient with inflammatory bowel disease demonstrates deep linear ulceration, transmural lymphoid aggregates, mesenteric fat wrapping (\"creeping fat\"), and fibrosis causing luminal narrowing.\n\nWhich cytokine pathway is most strongly implicated in the development of the fibrotic stricturing phenotype?",
      options: {
        A: "IL-4-mediated eosinophilic inflammation",
        B: "TGF-β-mediated fibroblast activation and extracellular matrix deposition",
        C: "Histamine-mediated vascular permeability",
        D: "IL-5-mediated mast cell activation",
        E: "Prostaglandin E2-mediated vasodilation",
      },
      answer: "B",
      rationale_correct:
        "Fibrotic strictures in Crohn's disease develop through repeated cycles of transmural inflammation and repair. Transforming growth factor-beta (TGF-β) promotes fibroblast proliferation and collagen deposition, resulting in irreversible bowel wall fibrosis and obstruction.",
      rationale_distractors: {
        A: "IL-4 drives the allergic type of inflammation, with eosinophils and IgE. It would fit asthma or eosinophilic oesophagitis, not the scarring of Crohn's disease.",
        C: "Histamine makes vessels leaky within minutes in an acute allergic reaction. It causes swelling, not the laying down of collagen.",
        D: "IL-5 is the cytokine that matures and activates eosinophils. It belongs to allergic and parasitic disease and does not drive fibrosis.",
        E: "Prostaglandin E2 widens vessels in acute inflammation and causes redness and warmth. It does not activate fibroblasts to form a stricture.",
      },
    },

    // 16. GI set A, Q7
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Ketogenesis",
      stem: "A patient with poorly controlled type 1 diabetes presents with elevated circulating ketone bodies. Increased hepatic fatty acid oxidation has contributed to this biochemical abnormality.\n\nWhich molecule serves as the precursor for ketone body synthesis?",
      options: {
        A: "Pyruvate",
        B: "Lactate",
        C: "Glucose-6-phosphate",
        D: "Acetyl-CoA",
        E: "Glycerol",
      },
      answer: "D",
      rationale_correct:
        "During insulin deficiency, increased lipolysis releases fatty acids into the circulation. These undergo beta-oxidation in hepatic mitochondria, producing acetyl-CoA. Excess acetyl-CoA is converted into ketone bodies through ketogenesis.",
      rationale_distractors: {
        A: "Pyruvate is the end product of glycolysis. It can be converted to acetyl-CoA, but in insulin deficiency the acetyl-CoA that feeds ketone production comes from fatty acid oxidation, and pyruvate is directed towards making glucose.",
        B: "Lactate is made from pyruvate when oxygen is short. The liver takes it up and turns it back into glucose; it is not used to make ketones.",
        C: "Glucose-6-phosphate is the first intermediate of glycolysis and the branch point for glycogen storage and the pentose phosphate pathway. It has no role in ketone production.",
        E: "Glycerol is released together with fatty acids when fat is broken down, which makes it tempting, but the liver uses it to make glucose. The fatty acids are the part that becomes ketones.",
      },
    },

    // 17. Endo set A, Q9
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Diabetic ketoacidosis",
      stem: "A 19-year-old man with type 1 diabetes is admitted with diabetic ketoacidosis (DKA). He has had one litre of 0.9% sodium chloride, and a fixed-rate intravenous insulin infusion is about to start. His urine output is good.\n\nInvestigations:\nGlucose | 30 mmol/L | 4.0-7.8\nBlood ketones | 5.8 mmol/L | less than 0.6\nBicarbonate | 9 mmol/L | 22-26\nPotassium | 5.1 mmol/L | 3.5-5.3\n\nWhat is the single most appropriate plan for his potassium?",
      options: {
        A: "Add potassium chloride to the intravenous fluids",
        B: "Delay the insulin until the potassium falls",
        C: "Give intravenous calcium gluconate",
        D: "Give nebulised salbutamol",
        E: "Withhold potassium until it falls below 3.5 mmol/L",
      },
      answer: "A",
      rationale_correct:
        "In DKA the serum potassium hides a large total-body deficit. Lack of insulin and acidosis move potassium out of cells, so the blood level looks normal or high, while the osmotic diuresis and vomiting have lost large amounts in the urine and gut. Once insulin starts, potassium moves back into cells and the serum level falls quickly, and the fluids dilute it further. Potassium chloride is therefore added to the fluids whenever the level is 5.5 mmol/L or below, with hourly checks and cardiac monitoring. It is left out only when the potassium is above 5.5 mmol/L or the patient is not passing urine.",
      rationale_distractors: {
        B: "Insulin is the treatment that switches off ketone production, so delaying it lets the acidosis worsen. The danger with insulin is a low potassium, not a high one. Insulin would be held back only if the potassium were already low, until it had been replaced.",
        C: "Calcium gluconate protects the heart in severe hyperkalaemia with electrocardiogram (ECG) changes. His potassium is in the reference range, so there is nothing to protect against. It would be right for a potassium of 6.5 mmol/L or more with tented T waves.",
        D: "Salbutamol pushes potassium into cells and is a treatment for hyperkalaemia. Here it would deepen the fall that insulin is about to cause.",
        E: "Waiting for the potassium to become low before replacing it invites arrhythmia and muscle weakness, because the level falls fast once insulin starts. Replacement starts while the level is still in range.",
      },
    },

    // 18. Nephro set, Q9
    {
      type: "sba",
      group: "Renal",
      topic: "Juxtaglomerular apparatus",
      stem: "Which of these cells secrete adenosine?",
      options: {
        A: "Granular cells",
        B: "Hepatocytes",
        C: "Macula densa cells",
        D: "Mesangial cells",
        E: "Juxtaglomerular apparatus",
      },
      answer: "C",
      rationale_correct:
        "Macula densa cells secrete adenosine. They sense the sodium chloride reaching the distal tubule, and when it is high they release adenosine, which constricts the afferent arteriole and brings the glomerular filtration rate back down.",
      rationale_distractors: {
        A: "Granular cells sit in the wall of the afferent arteriole and secrete renin.",
        B: "Hepatocytes are liver cells. Their part in this system is to make angiotensinogen, the protein that renin acts on.",
        D: "Mesangial cells support the glomerular capillaries and clear trapped debris. They are the housekeeping cells of the glomerulus.",
        E: "The juxtaglomerular apparatus is the whole structure, made up of the macula densa, the granular cells and nearby mesangial cells. It is not a single cell type, and within it the macula densa is the source of adenosine.",
      },
    },

    // 19. Endo set B, Q4
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Thyroid histology",
      stem: "A thyroid lobectomy specimen from a patient with a benign nodule is examined microscopically. Numerous follicles are lined by simple cuboidal epithelium and contain an eosinophilic protein-rich substance within their lumens.\n\nWhat is the function of this stored substance?",
      options: {
        A: "Synthesis of calcitonin",
        B: "Conversion of T4 to T3",
        C: "Production of TSH",
        D: "Storage of thyroid hormone precursors",
        E: "Storage of iodine-independent thyroid hormones",
      },
      answer: "D",
      rationale_correct:
        "The eosinophilic material is colloid, which consists primarily of thyroglobulin. The thyroid is unique among endocrine glands because it stores large amounts of hormone precursor extracellularly within follicles. Thyroglobulin binds iodinated tyrosine residues and serves as the precursor for T3 and T4 synthesis.",
      rationale_distractors: {
        A: "Calcitonin is made by the parafollicular C cells, which sit between the follicles. It is not made or stored in the colloid.",
        B: "T4 is converted to T3 by deiodinase enzymes, mostly in peripheral tissues such as the liver and kidney. This does not happen in the colloid.",
        C: "TSH is made by the thyrotrophs of the anterior pituitary. It acts on the follicular cells; it is not produced in the thyroid.",
        E: "There are no iodine-independent thyroid hormones. T3 and T4 both contain iodine, and the colloid stores them as iodinated thyroglobulin.",
      },
    },

    // 20. GI set B, Q1
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Large bowel obstruction",
      stem: "A 65-year-old patient presents to the emergency department with severe abdominal pain, bloating, and vomiting. The patient has a history of chronic constipation and has not passed stool for several days. Physical examination reveals a distended abdomen, hypoactive bowel sounds and tenderness in the right iliac fossa. The X-ray below confirmed the diagnosis. The medical team is concerned about potential complications, including bowel perforation.\n\nWhat anatomical structure is considered the most likely site of perforation in this case?",
      image: "images/abdominal-xray.jpg",
      image_caption: "Abdominal X-ray",
      options: {
        A: "Duodenum",
        B: "Ascending colon",
        C: "Caecum",
        D: "Descending colon",
        E: "Terminal ileum",
      },
      answer: "C",
      rationale_correct:
        "This is an X-ray showing a large bowel obstruction, with large dilated loops of the colon visible, and the caecum is the most common structure to perforate in large bowel obstruction.",
      rationale_distractors: {
        A: "The duodenum is far upstream of the blockage and is not stretched by a large bowel obstruction. A perforation here would fit a peptic ulcer.",
        B: "The ascending colon dilates too, but it is narrower than the caecum. The caecum has the widest diameter and the thinnest wall, so the tension in its wall is highest and it gives way first.",
        D: "The descending colon is narrower and has a thicker wall, and it often lies at or beyond the level of the blockage. It is not where the pressure does the most damage.",
        E: "When the ileocaecal valve holds, as it usually does, the pressure stays trapped in the colon and does not pass back into the ileum. The ileum is protected and the caecum takes the strain.",
      },
    },

    // 21. GI set A, Q9
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Portal hypertension",
      stem: "A patient with portal hypertension develops dilated veins within the lower oesophagus. Blood is diverted from the portal circulation into the systemic venous circulation.\n\nWhich pair of vessels forms the relevant portosystemic anastomosis?",
      options: {
        A: "Left gastric vein and azygos venous system",
        B: "Right gastric vein and inferior mesenteric vein",
        C: "Splenic vein and superior mesenteric vein",
        D: "Paraumbilical veins and hepatic veins",
        E: "Superior rectal vein and inferior mesenteric vein",
      },
      answer: "A",
      rationale_correct:
        "The left gastric vein drains into the portal venous system, while oesophageal veins communicate with the azygos venous system. In portal hypertension, increased blood flow through this anastomosis causes dilatation of submucosal oesophageal veins, resulting in oesophageal varices.",
      rationale_distractors: {
        B: "Both of these veins belong to the portal system, so joining them does not link the portal and systemic circulations.",
        C: "The splenic and superior mesenteric veins join behind the neck of the pancreas to form the portal vein. Both are portal vessels, so this is not a portosystemic anastomosis.",
        D: "The paraumbilical veins do form a portosystemic anastomosis, but with the superficial veins of the abdominal wall around the umbilicus, which gives caput medusae. The hepatic veins are not part of it.",
        E: "The superior rectal vein drains into the inferior mesenteric vein, so both are portal. The rectal anastomosis is between the superior rectal vein and the middle and inferior rectal veins, and it gives rectal varices.",
      },
    },

    // 22. Endo set B, Q8
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Hypoparathyroidism",
      stem: "A 35-year-old woman presents to the surgical ward 48 hours after undergoing a total thyroidectomy. She complains of tingling around her mouth and in her fingers. On examination, tapping over the facial nerve just anterior to the ear causes twitching of the ipsilateral facial muscles.\n\nWhich electrolyte abnormality and underlying pathology is most likely responsible for her symptoms?",
      options: {
        A: "Hypercalcaemia due to hypoparathyroidism",
        B: "Hypocalcaemia due to hypoparathyroidism",
        C: "Hyperphosphataemia due to hyperparathyroidism",
        D: "Hypernatraemia due to excess ADH secretion",
        E: "Hypophosphataemia due to hyperparathyroidism",
      },
      answer: "B",
      rationale_correct:
        "This patient has likely developed hypoparathyroidism following thyroid surgery, causing hypocalcaemia. Key clues in the patient's history: recent thyroidectomy, tingling around the mouth, paraesthesia in the fingers and a positive Chvostek sign (facial muscle twitching after tapping the facial nerve).",
      rationale_distractors: {
        A: "The pairing does not work: a lack of parathyroid hormone lowers the calcium. A high calcium also makes nerves less excitable, so it would not cause tingling or a facial twitch.",
        C: "Parathyroid hormone makes the kidney excrete phosphate, so hyperparathyroidism gives a low phosphate, not a high one. Her phosphate may well be high, but that is because her parathyroid hormone is low, and it is the low calcium that causes her symptoms.",
        D: "Excess ADH retains water and causes a low sodium, not a high one. Neither sodium abnormality causes tingling around the mouth or a positive Chvostek sign.",
        E: "A low phosphate is what hyperparathyroidism causes, along with a high calcium. Thyroid surgery damages or removes the parathyroid glands, so she has the opposite problem.",
      },
    },

    // 23. Nephro set, Q5
    {
      type: "sba",
      group: "Renal",
      topic: "Acid-base",
      stem: "A 75-year-old woman with type 2 diabetes is admitted with fever and abdominal pain. Her heart rate is 118 beats per minute and her blood pressure is 88/50 mmHg.\n\nInvestigations:\npH | 7.28 | 7.35-7.45\nPaCO2 | 3.5 kPa | 4.6-6.0\nBicarbonate | 12 mmol/L | 22-26\nSodium | 138 mmol/L | 135-145\nChloride | 104 mmol/L | 98-106\nUrea | 7.5 mmol/L | 2.5-7.8\nGlucose | 8.0 mmol/L | 4.0-7.8\nBlood ketones | 0.4 mmol/L | less than 0.6\nLactate | 9.0 mmol/L | 0.5-2.2\n\nWhat is the most likely cause of her acidosis?",
      options: {
        A: "Bicarbonate loss from diarrhoea",
        B: "Diabetic ketoacidosis (DKA)",
        C: "Lactic acidosis from sepsis",
        D: "Methanol poisoning",
        E: "Uraemic acidosis from end-stage kidney disease",
      },
      answer: "C",
      rationale_correct:
        "The low pH and low bicarbonate show a metabolic acidosis, and the low PaCO2 is respiratory compensation. The anion gap is sodium minus chloride minus bicarbonate: 138 - (104 + 12) = 22 mmol/L, which is raised, so an unmeasured acid has built up. The causes of a raised anion gap are lactate, ketones, kidney failure and toxins. Her ketones and urea are normal and her lactate is very high. Fever, tachycardia and hypotension mean sepsis with poor tissue perfusion, which makes cells respire anaerobically and produce lactate.",
      rationale_distractors: {
        A: "Diarrhoea loses bicarbonate and the kidney retains chloride in its place, so the anion gap stays normal. It would fit a low bicarbonate with a high chloride and a normal lactate.",
        B: "Diabetes makes this tempting, but her blood ketones are normal and her glucose is only 8.0 mmol/L. It would be right with ketones of 3.0 mmol/L or more and a high glucose.",
        D: "Methanol does raise the anion gap, but there is no history of ingestion and the lactate already explains the gap. It would fit visual disturbance after drinking contaminated or home-made alcohol.",
        E: "A failing kidney retains sulphate and phosphate and raises the anion gap, but only in advanced kidney failure. Her urea is normal. It would fit a very high urea and creatinine.",
      },
    },

    // 24. Endo set C, Q2
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Glucokinase",
      stem: "Which of the following hexokinases is expressed primarily in the liver and pancreatic β cells?",
      options: {
        A: "Hexokinase I",
        B: "Hexokinase II",
        C: "Hexokinase III",
        D: "Hexokinase IV",
        E: "Hexokinase V",
      },
      answer: "D",
      rationale_correct:
        "Hexokinase IV, also known as glucokinase, has a low affinity for glucose, so its activity changes with the glucose level. This makes it sensitive to glucose and helps the liver and pancreas regulate it.",
      rationale_distractors: {
        A: "Hexokinase I is found in most tissues, including the brain and red blood cells. It has a high affinity for glucose, so it works at full rate even when glucose is low.",
        B: "Hexokinase II is the main form in muscle and fat, the tissues that take up glucose in response to insulin.",
        C: "Hexokinase III is present at low levels in a few tissues and, like I and II, has a high affinity for glucose.",
        E: "There are four classic hexokinases, numbered I to IV. Hexokinase V is not one of them.",
      },
    },

    // 25. GI set B, Q5
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Toxic megacolon",
      stem: "A patient with severe ulcerative colitis develops abdominal distension, fever, tachycardia, and a transverse colon diameter of 8 cm.\n\nWhich mechanism most directly contributes to the loss of colonic tone seen in this condition?",
      options: {
        A: "Hyperplasia of the myenteric plexus",
        B: "Increased acetylcholine release from enteric neurons",
        C: "Excess nitric oxide production by activated inflammatory cells",
        D: "Enhanced sodium absorption by colonocytes",
        E: "Decreased cAMP production in smooth muscle",
      },
      answer: "C",
      rationale_correct:
        "Toxic megacolon results from severe inflammation extending into the muscularis propria. Inducible nitric oxide synthase generates excessive nitric oxide, causing smooth muscle relaxation, paralysis of colonic motility, progressive dilatation, and risk of perforation.",
      rationale_distractors: {
        A: "The myenteric plexus is damaged by the inflammation, not enlarged. More nerve cells would not explain a colon that has lost its tone.",
        B: "Acetylcholine makes colonic smooth muscle contract. More of it would raise the tone of the colon, not abolish it.",
        D: "In colitis the inflamed lining absorbs less sodium and water, which is why patients have diarrhoea. Sodium transport by the lining does not set the tone of the muscle.",
        E: "In smooth muscle cAMP causes relaxation, so less cAMP would favour contraction. It would not explain a dilated colon with no tone.",
      },
    },

    // 26. GI set A, Q6
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Gastric cancer staging",
      stem: "A 62-year-old man is diagnosed with gastric adenocarcinoma following upper GI endoscopy and biopsy. Further investigation is required to assess the depth of tumour invasion through the gastric wall.\n\nWhich imaging modality is particularly useful for assessing the individual layers of the gastric wall?",
      options: {
        A: "Abdominal plain radiography",
        B: "Endoscopic ultrasound",
        C: "Barium meal",
        D: "Transabdominal ultrasound",
        E: "Positron emission tomography",
      },
      answer: "B",
      rationale_correct:
        "Endoscopic ultrasound combines endoscopy with ultrasound imaging, allowing detailed visualisation of the layers of the gastrointestinal wall and nearby lymph nodes. It can therefore help assess local tumour invasion (T staging) and regional lymph node involvement.",
      rationale_distractors: {
        A: "A plain radiograph shows gas patterns and can suggest obstruction, but it cannot show the stomach wall at all.",
        C: "A barium meal outlines the lumen and the mucosal surface. It can show an ulcer or a filling defect but not how deep a tumour goes into the wall.",
        D: "An ultrasound probe on the abdomen is too far from the stomach, and gas in the stomach blocks the view, so the wall layers cannot be separated. It is more useful for the liver and gallbladder.",
        E: "Positron emission tomography looks for metabolically active disease elsewhere in the body. Its resolution is far too low to show the layers of the stomach wall.",
      },
    },

    // 27. Endo set A, Q10
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Hyponatraemia",
      stem: "A 66-year-old man with small cell lung cancer is brought in confused. He has no oedema, a normal jugular venous pressure and no postural drop in blood pressure.\n\nInvestigations:\nSerum sodium | 118 mmol/L | 135-145\nPlasma osmolality | 258 mOsm/kg | 275-295\nUrine osmolality | 520 mOsm/kg | 50-1200\nUrine sodium | 55 mmol/L | above 30 suggests renal loss\n\nWhat is the single most likely diagnosis?",
      options: {
        A: "Heart failure",
        B: "Primary polydipsia",
        C: "Pseudohyponatraemia",
        D: "Renal sodium loss with hypovolaemia",
        E: "Syndrome of inappropriate antidiuretic hormone secretion (SIADH)",
      },
      answer: "E",
      rationale_correct:
        "Work through hyponatraemia in three steps. The plasma osmolality is low, so this is a true dilutional hyponatraemia. He is euvolaemic: no oedema and no signs of fluid loss. With a low plasma osmolality, antidiuretic hormone (ADH) should be switched off and the urine should be very dilute, below 100 mOsm/kg. His urine is concentrated at 520 mOsm/kg and still contains sodium, so ADH is acting when it should not be. Small cell lung cancer is a classic source of ectopic ADH. SIADH is a diagnosis of exclusion, so thyroid function and cortisol are checked first.",
      rationale_distractors: {
        A: "Heart failure causes hypervolaemic hyponatraemia. It would fit ankle oedema, a raised jugular venous pressure and a low urine sodium, because the kidney is holding on to salt and water.",
        B: "Drinking too much water suppresses ADH, so the urine is very dilute. It would fit a urine osmolality below 100 mOsm/kg.",
        C: "Very high lipids or protein make the laboratory sodium read falsely low while the measured plasma osmolality stays normal. His osmolality is low, so the hyponatraemia is real. It would fit severe hypertriglyceridaemia or myeloma.",
        D: "Diuretics or adrenal insufficiency lose sodium in the urine, so the urine sodium is also high, but the patient is dry, with a postural drop in blood pressure. It would fit a patient on a thiazide who is clinically volume-depleted.",
      },
    },

    // 28. Nephro set, Q6
    {
      type: "sba",
      group: "Renal",
      topic: "Hyperparathyroidism",
      stem: "A patient has a parathyroid tumour that has led to excessive parathyroid hormone secretion. You check their calcium and phosphate levels.\n\nWhat do you expect to see?",
      options: {
        A: "Hypercalcaemia and hyperphosphataemia",
        B: "Hypercalcaemia and normal phosphate",
        C: "Hypocalcaemia and normal phosphate",
        D: "Hypocalcaemia and hyperphosphataemia",
        E: "Hypocalcaemia and hypophosphataemia",
      },
      answer: "B",
      rationale_correct:
        "Parathyroid hormone (PTH) drives bone resorption, which releases calcium and phosphate, and it makes the kidney excrete phosphate. Calcium levels are therefore raised, while phosphate levels stay normal.",
      rationale_distractors: {
        A: "PTH raises the calcium, but it also makes the kidney excrete phosphate, so the phosphate does not rise. A high calcium with a high phosphate would fit vitamin D excess.",
        C: "Excess PTH raises the calcium; it does not lower it. A low calcium points away from a tumour secreting PTH.",
        D: "This is the pattern of too little PTH. It would fit hypoparathyroidism after thyroid surgery, or chronic kidney disease, where phosphate is retained.",
        E: "A low calcium with a low phosphate is the pattern of vitamin D deficiency. PTH does rise in that setting, but as a response to the low calcium and not from a tumour.",
      },
    },

    // 29. Endo set B, Q2
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Steroid withdrawal",
      stem: "A 67-year-old man with severe COPD has taken oral prednisolone continuously for the past year. Following an admission with pneumonia, his corticosteroids are accidentally omitted for several days. He develops profound weakness, nausea, hypotension, and hypoglycaemia.\n\nWhich change most likely occurred in his adrenal glands before steroid withdrawal?",
      options: {
        A: "Hyperplasia of the zona glomerulosa",
        B: "Hypertrophy of the adrenal medulla",
        C: "Atrophy of the zona fasciculata due to suppressed ACTH secretion",
        D: "Diffuse cortical hyperplasia due to excess ACTH",
        E: "Increased catecholamine synthesis",
      },
      answer: "C",
      rationale_correct:
        "Long-term exogenous glucocorticoids suppress CRH and ACTH release through negative feedback. ACTH normally maintains the trophic function of the zona fasciculata and zona reticularis. Without ACTH stimulation, cortisol production decreases, the adrenal cortex ultimately atrophies, and sudden steroid withdrawal can cause adrenal crisis because endogenous cortisol production cannot immediately recover.",
      rationale_distractors: {
        A: "The zona glomerulosa makes aldosterone and is controlled mainly by angiotensin II and potassium, not ACTH, so it is largely spared and does not enlarge. Hyperplasia of this layer would fit primary hyperaldosteronism, with hypertension and a low potassium.",
        B: "The adrenal medulla makes catecholamines and is controlled by sympathetic nerves, not ACTH. Long-term steroids do not make it enlarge.",
        D: "This is the opposite of what happens. His ACTH has been suppressed, not raised. Diffuse cortical hyperplasia would fit a pituitary adenoma or an ectopic source making ACTH.",
        E: "More catecholamines would raise the blood pressure and the blood glucose, and he has hypotension and hypoglycaemia. Catecholamine excess would fit a phaeochromocytoma.",
      },
    },

    // 30. GI set B, Q2
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Mesenteric ischaemia",
      stem: "A patient develops sudden severe abdominal pain with minimal tenderness on examination. CT angiography demonstrates acute thromboembolic occlusion of the superior mesenteric artery immediately distal to the origin of the inferior pancreaticoduodenal artery.\n\nWhich bowel segment is most likely to remain viable?",
      options: {
        A: "Mid-jejunum",
        B: "Distal ileum",
        C: "Caecum",
        D: "Ascending colon",
        E: "Second part of the duodenum",
      },
      answer: "E",
      rationale_correct:
        "The second part of the duodenum receives dual blood supply from superior pancreaticoduodenal vessels (coeliac territory) and inferior pancreaticoduodenal vessels (SMA territory). This collateral network protects the duodenum from ischaemia despite proximal SMA occlusion. The remaining options rely predominantly on SMA perfusion.",
      rationale_distractors: {
        A: "The jejunum is supplied by the jejunal branches of the superior mesenteric artery, which arise beyond the blockage. It has no second supply from another trunk.",
        B: "The distal ileum is supplied by the ileal branches and the ileocolic artery, at the far end of the superior mesenteric artery. It is the furthest from any collateral supply.",
        C: "The caecum is supplied by the ileocolic artery, a branch of the superior mesenteric artery beyond the blockage.",
        D: "The ascending colon is supplied by the ileocolic and right colic arteries, both from the superior mesenteric artery. The marginal artery can bring some blood round from the inferior mesenteric artery, but this is least reliable on the right side of the colon.",
      },
    },

    // 31. GI set A, Q3
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Helicobacter pylori",
      stem: "A 38-year-old man presents with recurrent epigastric pain that temporarily improves after eating. Upper GI endoscopy identifies a duodenal ulcer, and investigations confirm antral-predominant Helicobacter pylori infection.\n\nWhich hormonal change contributes to the development of his ulcer?",
      options: {
        A: "Reduced somatostatin secretion",
        B: "Reduced gastrin secretion",
        C: "Increased secretin secretion",
        D: "Increased cholecystokinin secretion",
        E: "Reduced histamine secretion",
      },
      answer: "A",
      rationale_correct:
        "Antral predominant H. pylori reduces somatostatin secretion from D cells. This removes inhibition of G cells, which increases gastrin release and as a result, gastric acid secretion. Increased acid delivery to the duodenum predisposes to ulceration.",
      rationale_distractors: {
        B: "Gastrin rises, not falls, because the G cells lose their somatostatin brake. Less gastrin would mean less acid and would protect against a duodenal ulcer.",
        C: "Secretin is released when acid reaches the duodenum and makes the pancreas secrete bicarbonate to neutralise it. It is a protective response to the acid, not the cause of the ulcer.",
        D: "Cholecystokinin is released by fat and protein in the duodenum. It contracts the gallbladder and releases pancreatic enzymes, and it does not drive acid secretion.",
        E: "Histamine from enterochromaffin-like cells stimulates the parietal cells, and the raised gastrin releases more of it, not less. Less histamine would lower acid, which is how H2 receptor blockers help ulcers heal.",
      },
    },

    // 32. Endo set B, Q6
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Type 2 diabetes",
      stem: "A 58-year-old man with obesity and hypertension has had impaired glucose tolerance for 8 years. During this period, fasting insulin concentrations were elevated. He now develops overt Type 2 diabetes mellitus despite persistently raised insulin levels.\n\nHistological examination of pancreatic islets in patients with this disease most commonly demonstrates which finding?",
      options: {
        A: "Lymphocytic infiltration with selective β-cell destruction",
        B: "Destruction of α-cells with glucagon deficiency",
        C: "Fibrosis restricted to exocrine pancreatic tissue",
        D: "Neoplastic proliferation of β-cells",
        E: "Amyloid deposition within islets associated with progressive β-cell dysfunction",
      },
      answer: "E",
      rationale_correct:
        "The characteristic histological finding in T2DM is islet amyloid polypeptide (amylin) deposition within the islets of Langerhans. Amylin is co-secreted with insulin by β-cells. Accumulation contributes to progressive β-cell dysfunction, β-cell loss and consequent deteriorating glycaemic control.",
      rationale_distractors: {
        A: "Lymphocytes invading the islets and destroying β-cells is the insulitis of type 1 diabetes. It would fit a young patient with low insulin levels, not years of raised insulin.",
        B: "Loss of α-cells is not a feature of type 2 diabetes, where glucagon is, if anything, too high. Losing both α-cells and β-cells would fit diabetes after pancreatitis or pancreatic surgery.",
        C: "Scarring of the exocrine pancreas is the picture of chronic pancreatitis or cystic fibrosis. It would fit a patient with abdominal pain and fatty stools.",
        D: "A tumour of β-cells is an insulinoma. It makes too much insulin and causes fasting hypoglycaemia, not diabetes.",
      },
    },

    // 33. Nephro set, Q2
    {
      type: "sba",
      group: "Renal",
      topic: "Haematuria",
      stem: "A 30-year-old man notices cola-coloured urine two days after a sore throat. His blood pressure is 158/96 mmHg. Urine dipstick shows blood 3+ and protein 2+. Urine microscopy shows red-cell casts and dysmorphic red cells.\n\nFrom which part of the urinary tract is the bleeding most likely to arise?",
      options: {
        A: "Bladder",
        B: "Glomerulus",
        C: "Prostate",
        D: "Ureter",
        E: "Urethra",
      },
      answer: "B",
      rationale_correct:
        "Casts are moulded inside the tubule, so red cells trapped in a cast must have entered the urine at the glomerulus, above the tubule. The red cells are dysmorphic because they were squeezed through a damaged glomerular basement membrane. Proteinuria and a raised blood pressure complete the nephritic picture. Visible haematuria within a day or two of a sore throat is typical of immunoglobulin A (IgA) nephropathy.",
      rationale_distractors: {
        A: "Bladder bleeding enters the urine below the tubules, so the red cells keep their normal shape and there are no casts. It would fit painless visible haematuria in an older smoker with a bladder tumour.",
        C: "Prostatic bleeding also enters below the kidney and gives no casts. It would fit an older man with a poor stream, hesitancy and an enlarged prostate.",
        D: "A ureteric stone causes haematuria with normal-shaped red cells and no casts. It would fit sudden colicky pain running from the loin to the groin.",
        E: "Urethral bleeding is usually seen at the start of the stream and gives no casts or proteinuria. It would fit trauma, catheterisation or urethritis.",
      },
    },

    // 34. Endo set C, Q4
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Hypertension in diabetes",
      stem: "A 58-year-old patient with well-managed type 2 diabetes comes into clinic for his chronic disease review. His 2-week blood pressure average is 147/92 mmHg.\n\nWhich medication should he start with (assuming no drug interactions)?",
      options: {
        A: "Amlodipine",
        B: "Verapamil",
        C: "Atenolol",
        D: "Losartan",
        E: "Dapagliflozin",
      },
      answer: "D",
      rationale_correct:
        "An ACE inhibitor or an angiotensin receptor blocker (ARB) such as losartan is the classic first-line choice in type 2 diabetes because it protects the kidneys. An SGLT2 inhibitor is often added, especially if there are other cardiovascular concerns.",
      rationale_distractors: {
        A: "Amlodipine would be first line for a 58-year-old without diabetes, which makes it tempting. Type 2 diabetes changes the first choice to an ACE inhibitor or ARB at any age.",
        B: "Verapamil is a calcium channel blocker used mainly to slow the heart rate in arrhythmias and for angina. It is not a first-line drug for hypertension.",
        C: "Beta blockers such as atenolol are not first line for hypertension. They are kept for later steps or for patients with another reason to take one, such as angina.",
        E: "Dapagliflozin is an SGLT2 inhibitor. It lowers blood pressure a little and protects the heart and kidneys, but it is added for those reasons and is not the first treatment for hypertension.",
      },
    },

    // 35. GI set B, Q4
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Hirschsprung disease",
      stem: "During embryological development, failure of neural crest cell migration most directly affects which bowel plexus in Hirschsprung disease?",
      options: {
        A: "Meissner's plexus only",
        B: "Auerbach's plexus only",
        C: "Both Meissner's and Auerbach's plexuses",
        D: "Coeliac plexus",
        E: "Superior mesenteric plexus",
      },
      answer: "C",
      rationale_correct:
        "Aganglionosis, which is the mechanism behind Hirschsprung's disease, involves absence of ganglion cells in both enteric nervous system plexuses.",
      rationale_distractors: {
        A: "Meissner's (submucosal) plexus is affected, but not on its own. The neural crest cells that fail to arrive would have formed both plexuses.",
        B: "Auerbach's (myenteric) plexus is affected, and its loss explains why the bowel cannot relax, but the submucosal plexus is missing too. That is why a rectal suction biopsy, which samples the submucosa, can make the diagnosis.",
        D: "The coeliac plexus is a sympathetic plexus around the coeliac trunk on the aorta. It lies outside the bowel wall and is not where the ganglion cells are missing.",
        E: "The superior mesenteric plexus also lies outside the bowel wall, around the origin of the superior mesenteric artery. Hirschsprung disease affects the plexuses within the wall of the distal bowel.",
      },
    },

    // 36. GI set A, Q5
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Anaemia of chronic disease",
      stem: "A 60-year-old woman with longstanding rheumatoid arthritis develops anaemia. Blood tests demonstrate reduced serum iron and elevated ferritin. Chronic inflammation has increased the production of interleukin-6.\n\nWhich hepatic hormone is responsible for reducing iron availability in this patient?",
      options: {
        A: "Erythropoietin",
        B: "Hepcidin",
        C: "Thrombopoietin",
        D: "Insulin-like growth factor 1",
        E: "Transferrin",
      },
      answer: "B",
      rationale_correct:
        "Chronic inflammation increases IL-6 production, stimulating hepatic hepcidin secretion. Hepcidin causes ferroportin degradation, reducing intestinal iron absorption and iron release from macrophages. This results in reduced circulating iron despite elevated iron stores, leading to anaemia of chronic disease.",
      rationale_distractors: {
        A: "Erythropoietin is made by the kidney in adults, not the liver. It drives red cell production and does not control how much iron is available.",
        C: "Thrombopoietin is made by the liver, but it controls platelet production, not iron.",
        D: "Insulin-like growth factor 1 is made by the liver in response to growth hormone and mediates growth. It has no role in iron handling.",
        E: "Transferrin is made by the liver and carries iron in the blood, which makes it tempting, but it is a transport protein and not a hormone. It does not lock iron away, and its level is low or normal in anaemia of chronic disease.",
      },
    },

    // 37. Endo set B, Q7
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Thyroid hormone synthesis",
      stem: "A 24-year-old woman presents with fatigue, weight gain, and cold intolerance. Laboratory investigations reveal low levels of circulating thyroxine (T4) despite elevated thyroid-stimulating hormone (TSH) levels. Further studies show that her thyroid gland is unable to effectively couple iodinated tyrosine molecules.\n\nWhich of the following processes in thyroid hormone synthesis is most likely impaired in this patient?",
      options: {
        A: "Uptake of iodide into follicular cells via sodium-iodide symporter",
        B: "Oxidation of iodide to iodine by thyroid peroxidase",
        C: "Iodination of tyrosine residues in thyroglobulin to form MIT and DIT",
        D: "Coupling of iodinated tyrosine residues to form T3 and T4",
        E: "Release of thyroid hormones from thyroglobulin via proteolysis",
      },
      answer: "D",
      rationale_correct:
        "The coupling of iodinated tyrosine residues within thyroglobulin is a critical step in the synthesis of thyroid hormones. Specifically, the coupling of two diiodotyrosine (DIT) molecules forms thyroxine (T4), while the coupling of one monoiodotyrosine (MIT) and one DIT forms triiodothyronine (T3).",
      rationale_distractors: {
        A: "Uptake of iodide is the first step, known as trapping. A fault here would mean too little iodide inside the cell, but her tyrosine residues are being iodinated, so iodide is getting in.",
        B: "Oxidation of iodide is the second step and comes before the tyrosines are iodinated. Her thyroid makes iodinated tyrosines, so this step is working.",
        C: "Iodination is the step that makes MIT and DIT. In this patient they are made but cannot be joined together, so the fault lies one step later.",
        E: "Proteolysis is the last step, when thyroglobulin is taken back into the cell and broken down to release T3 and T4. It can only release hormone that coupling has already made.",
      },
    },

    // 38. Nephro set, Q10
    {
      type: "sba",
      group: "Renal",
      topic: "eGFR",
      stem: "Which of the following would NOT cause an overestimation of eGFR?",
      options: {
        A: "Older patient",
        B: "Female patient",
        C: "Patient with amyotrophic lateral sclerosis (ALS)",
        D: "Patient missing an arm",
        E: "Patient with hypertension",
      },
      answer: "E",
      rationale_correct:
        "The eGFR is calculated from the serum creatinine, which comes from muscle. Less muscle means less creatinine, which makes kidney function look better than it is and overestimates the eGFR. Hypertension does not lower muscle mass. It is more likely to damage the glomerulus, giving a low or normal eGFR.",
      rationale_distractors: {
        A: "Older patients have less muscle, so they make less creatinine. Their kidney function can look better than it is.",
        B: "Women have less muscle on average than men, so they make less creatinine. Read without allowing for this, their kidney function looks better than it is.",
        C: "Amyotrophic lateral sclerosis causes muscle wasting. Creatinine production falls and the eGFR is overestimated.",
        D: "A missing limb means less muscle and less creatinine, so the eGFR is overestimated.",
      },
    },

    // 39. Endo set A, Q7
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Adrenal insufficiency",
      stem: "A 34-year-old man has had four months of tiredness, weight loss, salt craving and dizziness when he stands. His blood pressure is 96/58 mmHg lying and 80/50 mmHg standing. His palmar creases, gums and a recent appendicectomy scar have become darker. His sodium is 128 mmol/L (reference 135-145) and his potassium is 5.6 mmol/L (reference 3.5-5.3).\n\nWhich mechanism best explains his skin pigmentation?",
      options: {
        A: "Aldosterone excess stimulating melanocytes",
        B: "Catecholamine excess stimulating melanocytes",
        C: "High adrenocorticotrophic hormone (ACTH) stimulating melanocytes",
        D: "Iron deposition in the dermis",
        E: "Low cortisol acting directly on melanocytes",
      },
      answer: "C",
      rationale_correct:
        "This is primary adrenal insufficiency (Addison's disease): the adrenal cortex has failed, so cortisol and aldosterone are both low. Low cortisol removes negative feedback on the pituitary, which makes more pro-opiomelanocortin and cuts it into ACTH and related peptides. These bind the melanocortin-1 receptor on melanocytes and increase melanin, most visibly in creases, the gums and new scars. Pigmentation is therefore a sign of primary disease. In secondary (pituitary) adrenal insufficiency ACTH is low and the skin is pale.",
      rationale_distractors: {
        A: "Aldosterone is low here, not high, which is why his sodium is low, his potassium is high and his blood pressure drops when he stands. Aldosterone has no action on melanocytes. Aldosterone excess would fit hypertension with a low potassium.",
        B: "Catecholamine excess comes from a phaeochromocytoma. It would fit episodes of headache, sweating, palpitations and pallor with high blood pressure.",
        D: "Iron deposition causes the bronze skin of haemochromatosis. It would fit a patient with diabetes, liver disease and joint pain, without postural hypotension or these electrolyte changes.",
        E: "Cortisol has no direct effect on melanocytes. Low cortisol causes pigmentation only indirectly, by raising ACTH, which is why low cortisol from pituitary disease does not darken the skin.",
      },
    },

    // 40. GI set B, Q10
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Colorectal cancer spread",
      stem: "A 67-year-old man is diagnosed with an adenocarcinoma located in the sigmoid colon. CT staging demonstrates enlarged lymph nodes along the course of the inferior mesenteric artery. The pattern of nodal spread is most consistent with the normal lymphatic drainage of the tumour.\n\nWhich lymph node group would most likely be involved first following spread beyond the epicolic and paracolic lymph nodes?",
      options: {
        A: "Superior mesenteric lymph nodes",
        B: "Inferior mesenteric lymph nodes",
        C: "Internal iliac lymph nodes",
        D: "External iliac lymph nodes",
        E: "Para-aortic lymph nodes",
      },
      answer: "B",
      rationale_correct:
        "Lymphatic drainage of the colon generally follows the arterial supply. The sigmoid colon drains initially to epicolic and paracolic nodes, then to intermediate nodes along the sigmoid arteries, and subsequently to the inferior mesenteric lymph nodes. More advanced disease may spread further to para-aortic nodes. Internal iliac drainage is more characteristic of the rectum, particularly the lower rectum.",
      rationale_distractors: {
        A: "The superior mesenteric nodes drain the midgut, from the lower duodenum to the proximal two-thirds of the transverse colon. They would be involved by a tumour of the caecum or ascending colon.",
        C: "The internal iliac nodes drain the lower rectum and upper anal canal. They would fit a low rectal tumour.",
        D: "The external iliac nodes receive lymph from the lower limb, by way of the inguinal nodes, and from some pelvic organs such as the bladder. They are not on the drainage route of the colon.",
        E: "The para-aortic nodes are the next station after the inferior mesenteric nodes, so they are involved later, in more advanced disease.",
      },
    },

    // 41. GI set A, Q8
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Biliary anatomy",
      stem: "A 46-year-old woman presents with intermittent right upper quadrant pain following meals. Ultrasound demonstrates a gallstone obstructing the cystic duct, but her serum bilirubin concentration is normal.\n\nWhich anatomical feature explains the absence of jaundice?",
      options: {
        A: "Bile can pass directly from the gallbladder into the duodenum",
        B: "The pancreatic duct drains bile into the duodenum",
        C: "Hepatic bile can continue to flow through the common bile duct",
        D: "The cystic duct provides the main route of bilirubin excretion",
        E: "Bilirubin is predominantly excreted by the kidneys",
      },
      answer: "C",
      rationale_correct:
        "Obstruction of the cystic duct prevents bile from entering or leaving the gallbladder. However, bile produced by the liver can still pass through the common hepatic duct and common bile duct into the duodenum. This means that isolated cystic duct obstruction does not usually cause obstructive jaundice.",
      rationale_distractors: {
        A: "There is no direct route from the gallbladder to the duodenum. The gallbladder empties only through the cystic duct into the common bile duct. A direct opening exists only as an abnormal fistula, which is how a stone causes gallstone ileus.",
        B: "The pancreatic duct carries pancreatic juice, not bile. It joins the common bile duct at the ampulla just before the duodenum.",
        D: "The cystic duct is a side branch that lets bile in and out of the gallbladder for storage. The main route is the common hepatic duct and common bile duct. If the cystic duct were the main route, she would be jaundiced.",
        E: "Bilirubin is excreted in bile, not by the kidneys. Conjugated bilirubin appears in the urine only when it cannot drain into the gut.",
      },
    },

    // 42. Endo set B, Q10
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Pituitary histology",
      stem: "A 34-year-old woman presents with secondary amenorrhoea and galactorrhoea. MRI demonstrates a 9 mm lesion confined to the anterior pituitary gland. Following transsphenoidal resection, histological examination identifies a population of cells with eosinophilic cytoplasm arranged in cords around a rich network of sinusoidal capillaries.\n\nWhich hormone is most likely produced by these cells?",
      options: {
        A: "ACTH",
        B: "FSH",
        C: "Prolactin",
        D: "Growth hormone",
        E: "ADH",
      },
      answer: "D",
      rationale_correct:
        "The key hint in the stem of the question is the description of eosinophilic cytoplasm, which is seen in acidophils. Both prolactin- and GH-secreting cells are acidophils, however, there are typically fewer lactotrophs (prolactin); in comparison, somatotrophs (GH) make up approximately 50% of anterior pituitary cells. Therefore making GH the most likely hormone associated with an acidophil.",
      rationale_distractors: {
        A: "ACTH is made by corticotrophs, which are basophils. Their cytoplasm stains blue-purple, not pink.",
        B: "FSH is made by gonadotrophs, which are also basophils.",
        C: "Lactotrophs are acidophils too, and her symptoms are those of prolactin excess, which makes this the tempting answer. The question asks about the cell type described on histology, and somatotrophs are the commonest acidophils in the anterior pituitary.",
        E: "ADH is made by neurons in the hypothalamus and released from the posterior pituitary. It is not made by the cells of the anterior pituitary.",
      },
    },

    // 43. Nephro set, Q4
    {
      type: "sba",
      group: "Renal",
      topic: "Transplant rejection",
      stem: "A 48-year-old woman with end-stage kidney disease receives a kidney from a deceased donor. She has had three pregnancies and several blood transfusions. Within minutes of the vascular clamps being released, the kidney becomes swollen, dusky and mottled, and it produces no urine. The graft has to be removed.\n\nWhat is the most likely cause of the graft failure?",
      options: {
        A: "Acute T-cell mediated rejection",
        B: "Chronic allograft injury",
        C: "Delayed graft function from acute tubular necrosis",
        D: "Hyperacute rejection",
        E: "Tacrolimus (calcineurin inhibitor) toxicity",
      },
      answer: "D",
      rationale_correct:
        "Pregnancies and blood transfusions expose the immune system to foreign human leucocyte antigens (HLA), so she already had antibodies against the donor before the operation. As soon as blood flows through the graft, these preformed antibodies bind the donor endothelium, fix complement and cause widespread thrombosis, so the kidney dies within minutes to hours. It cannot be treated, only prevented, which is why ABO blood group matching and a crossmatch are done before every transplant.",
      rationale_distractors: {
        A: "T cells need days to weeks to be activated, so this cannot happen within minutes. It would fit a rising creatinine in the first weeks or months, with lymphocytes invading the tubules on biopsy, and it usually responds to high-dose steroids.",
        B: "This is slow scarring of the graft over months to years. It would fit a gradual rise in creatinine with proteinuria and hypertension several years after the transplant.",
        C: "This is common after a deceased-donor transplant with a long ischaemic time, but the kidney is well perfused and looks healthy; it simply makes little urine for days and then recovers. A swollen, dusky graft that has to be removed does not fit.",
        E: "Tacrolimus constricts the afferent arteriole and raises the creatinine over weeks to months. It would fit a rising creatinine with a tacrolimus level above the target range, improving when the dose is reduced.",
      },
    },

    // 44. Endo set B, Q3
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Thyroid axis",
      stem: "A 32-year-old woman reports lethargy, cold intolerance, constipation, and weight gain. Examination reveals delayed relaxation of ankle reflexes. Laboratory tests show a free T4 concentration below the reference range and a markedly elevated TSH.\n\nWhat is the most likely hypothalamic response?",
      options: {
        A: "Reduced TRH secretion due to TSH excess",
        B: "Increased TRH secretion due to loss of thyroid hormone feedback",
        C: "Reduced TRH secretion due to low T4",
        D: "Complete suppression of TRH secretion",
        E: "Unchanged TRH secretion because feedback occurs only at the pituitary",
      },
      answer: "B",
      rationale_correct:
        "This is primary hypothyroidism, where the thyroid gland is failing. The low T4 removes negative feedback at the hypothalamus, so TRH rises, and at the pituitary, so TSH rises. Therefore both TRH and TSH rise in an attempt to stimulate thyroid hormone production.",
      rationale_distractors: {
        A: "The signal that matters most to the hypothalamus is thyroid hormone, and that is low, so TRH rises. A high TSH does not switch TRH off while T4 remains low.",
        C: "This has the feedback the wrong way round: a low T4 removes the brake on TRH. A low TRH together with a low T4 would be hypothalamic disease, and then the TSH would be low or normal, not markedly raised.",
        D: "TRH is suppressed when there is too much thyroid hormone. It would fit thyrotoxicosis such as Graves' disease, with a high T4 and a suppressed TSH.",
        E: "Thyroid hormone feeds back on both the hypothalamus and the pituitary, so TRH does change.",
      },
    },

    // 45. GI set B, Q9
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Upper GI bleeding",
      stem: "A 58-year-old man who is a 20-pack-year smoker with an extensive history of heavy alcohol use presents with dyspepsia. He was tested and found to be positive for H. pylori infection. Later in the evening, he has an episode of haematemesis and collapses.\n\nWhat is the most likely vessel to be responsible?",
      options: {
        A: "Portal vein",
        B: "Short gastric arteries",
        C: "Superior mesenteric artery",
        D: "Gastroduodenal artery",
        E: "None of the above",
      },
      answer: "D",
      rationale_correct:
        "Dyspepsia with H. pylori infection points to a duodenal ulcer, which is more common than a gastric ulcer. An ulcer on the posterior wall of the first part of the duodenum can erode into the gastroduodenal artery, which runs directly behind it. This causes a large bleed, with haematemesis and collapse.",
      rationale_distractors: {
        A: "His alcohol history makes bleeding varices tempting, but varices are dilated veins at the lower oesophagus; the portal vein itself does not bleed into the gut. Varices would fit a patient with signs of chronic liver disease.",
        B: "The short gastric arteries supply the fundus of the stomach. They do not lie near the usual sites of peptic ulcers.",
        C: "The superior mesenteric artery supplies the bowel from the lower duodenum to the transverse colon. It does not lie behind the first part of the duodenum and is not eroded by peptic ulcers.",
        E: "A vessel is responsible. A perforated ulcer, usually on the anterior wall, causes sudden severe abdominal pain and a rigid abdomen, not vomiting of blood. Haematemesis with collapse means an ulcer has eroded an artery.",
      },
    },

    // 46. GI set A, Q1
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Achalasia",
      stem: "A 42-year-old man presents to his GP with difficulty swallowing both solids and liquids. Oesophageal manometry demonstrates incomplete relaxation of the lower oesophageal sphincter and absent normal peristalsis.\n\nWhich neurotransmitter normally contributes to relaxation of the lower oesophageal sphincter?",
      options: {
        A: "Acetylcholine",
        B: "Noradrenaline",
        C: "Nitric oxide",
        D: "Substance P",
        E: "Dopamine",
      },
      answer: "C",
      rationale_correct:
        "Nitric oxide is an inhibitory neurotransmitter released by enteric neurons, therefore resulting in smooth muscle relaxation. In achalasia, degeneration of inhibitory neurons in the myenteric plexus results in impaired LOS relaxation and loss of normal peristalsis.",
      rationale_distractors: {
        A: "Acetylcholine is the main excitatory transmitter of the enteric motor neurons. It contracts smooth muscle and raises the tone of the sphincter. In achalasia this excitatory drive is left unopposed, which is part of why the sphincter stays tight.",
        B: "Noradrenaline is released by sympathetic fibres. In the gut it slows motility and tends to contract sphincters, so it does not relax the lower oesophageal sphincter.",
        D: "Substance P is an excitatory transmitter released alongside acetylcholine. It causes smooth muscle to contract.",
        E: "Dopamine acts in the gut mainly by reducing acetylcholine release, which is why dopamine antagonists such as metoclopramide speed gastric emptying. It is not the transmitter the inhibitory neurons of the myenteric plexus use to open the sphincter during a swallow.",
      },
    },

    // 47. Endo set C, Q1
    {
      type: "sba",
      group: "Endocrinology",
      topic: "C-peptide",
      stem: "A patient with hyperglycaemia comes into your practice, but you are not certain whether they have type 1 or type 2 diabetes.\n\nWhich marker would you use to determine insulin production?",
      options: {
        A: "Glucagon",
        B: "Proinsulin",
        C: "C-peptide",
        D: "Ketone bodies",
        E: "Somatostatin",
      },
      answer: "C",
      rationale_correct:
        "C-peptide is a by-product of insulin production in the pancreatic beta cells and is released into the bloodstream, so its level reflects how much insulin the patient is making.",
      rationale_distractors: {
        A: "Glucagon is made by the alpha cells and raises the blood glucose. Its level says nothing about how much insulin is being made.",
        B: "Proinsulin is the precursor that is cut into insulin and C-peptide. Almost all of it is cut before release, so very little circulates and it is not the routine measure.",
        D: "Ketones show that fat is being broken down, which happens when insulin is very low but also in fasting. They do not measure insulin production.",
        E: "Somatostatin is made by the delta cells and holds back the release of both insulin and glucagon. It is not a marker of insulin production.",
      },
    },

    // 48. Nephro set, Q7
    {
      type: "sba",
      group: "Renal",
      topic: "Neurogenic bladder",
      stem: "A patient has an infrasacral spinal injury that affects his bladder.\n\nWhich of the following best describes his bladder function?",
      options: {
        A: "Paralysis of the detrusor muscle, inability to relax the internal sphincter",
        B: "Uncontrolled contraction of the detrusor, paralysis of the internal sphincter",
        C: "Uncontrolled contraction of the detrusor, inability to relax the internal sphincter",
        D: "Overactive contraction of the detrusor, relaxation of the internal sphincter preserved",
        E: "Paralysis of the detrusor muscle, control of the external sphincter retained",
      },
      answer: "A",
      rationale_correct:
        "An infrasacral injury paralyses the detrusor muscle, and the internal sphincter cannot relax. The result is a flaccid bladder with a large capacity and chronic retention.",
      rationale_distractors: {
        B: "This describes an injury at about T12. The parasympathetic supply from S2 to S4 drives the detrusor unchecked, while the internal sphincter is paralysed.",
        C: "This describes a suprasacral injury. The detrusor contracts by reflex against a sphincter that does not relax, which gives a high-pressure bladder.",
        D: "This describes a lesion above the pons. The detrusor is overactive but the sphincter still relaxes in step with it, so the patient passes urine without control.",
        E: "This describes damage limited to the parasympathetic supply from S2 to S4. The detrusor is paralysed but the external sphincter still works, so the patient stays continent but cannot void.",
      },
    },

    // 49. Endo set A, Q8
    {
      type: "sba",
      group: "Endocrinology",
      topic: "Hypocalcaemia",
      stem: "A 42-year-old woman has a total thyroidectomy for Graves' disease. The next day she develops tingling around her mouth and painful spasm of her hands. Tapping over the facial nerve in front of her ear makes the corner of her mouth twitch.\n\nWhich biochemical abnormality is most likely responsible?",
      options: {
        A: "Hypercalcaemia",
        B: "Hyperkalaemia",
        C: "Hypermagnesaemia",
        D: "Hypernatraemia",
        E: "Hypocalcaemia",
      },
      answer: "E",
      rationale_correct:
        "The four parathyroid glands lie on the back of the thyroid and can be removed, bruised or lose their blood supply during thyroidectomy. Parathyroid hormone (PTH) then falls and so does the calcium. A low calcium lowers the threshold for nerves to fire, which causes tingling around the mouth and in the fingers, carpopedal spasm and a facial twitch when the facial nerve is tapped (Chvostek's sign). Trousseau's sign, hand spasm when a blood pressure cuff is inflated, means the same thing.",
      rationale_distractors: {
        A: "A high calcium makes nerve and muscle less excitable, not more. It would fit thirst, polyuria, constipation, kidney stones, bone pain and low mood.",
        B: "A high potassium causes muscle weakness and dangerous arrhythmias, with tall tented T waves on the electrocardiogram (ECG). It would fit kidney failure or potassium-sparing drugs.",
        C: "A high magnesium depresses neuromuscular transmission and causes weakness and loss of reflexes, the opposite of tetany. It would fit a patient with kidney failure given magnesium. A low magnesium, however, can cause a low calcium.",
        D: "A high sodium causes thirst, confusion and drowsiness from water loss. It would fit diabetes insipidus or a patient unable to drink.",
      },
    },

    // 50. GI set B, Q6
    {
      type: "sba",
      group: "Gastroenterology",
      topic: "Coeliac disease",
      stem: "A histological specimen from the small bowel demonstrates complete villous atrophy, crypt hyperplasia, increased intraepithelial lymphocytes, and expansion of the lamina propria by plasma cells.\n\nWhich physiological consequence occurs earliest as a direct result of these changes?",
      options: {
        A: "Vitamin B12 deficiency",
        B: "Cholesterol gallstone formation",
        C: "Reduced absorptive surface area causing impaired iron uptake",
        D: "Bile salt diarrhoea",
        E: "Oxalate nephropathy",
      },
      answer: "C",
      rationale_correct:
        "The stem includes classic findings of coeliac disease affecting the proximal small intestine (duodenum and proximal jejunum). Iron is absorbed predominantly in the proximal small intestine, making iron deficiency anaemia one of the earliest and most common clinical manifestations. Vitamin B12 deficiency and bile salt-related complications are more characteristic of terminal ileal disease.",
      rationale_distractors: {
        A: "Vitamin B12 is absorbed in the terminal ileum, which coeliac disease reaches late if at all, and the liver holds stores that last for years. It would fit Crohn's disease of the terminal ileum or an ileal resection.",
        B: "Cholesterol gallstones follow the loss of bile salts when the terminal ileum is diseased or removed. They are not an early result of damage to the proximal small bowel.",
        D: "Bile salts are reabsorbed in the terminal ileum. Bile salt diarrhoea would fit terminal ileal disease or resection, when bile salts spill into the colon.",
        E: "Oxalate nephropathy needs long-standing fat malabsorption, which lets the colon absorb too much oxalate. It is a late complication, seen most after ileal resection.",
      },
    },
  ],
};
