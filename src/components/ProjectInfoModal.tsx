/**
 * Project Info Modal Component
 * Class 12 CBSE Artificial Intelligence Capstone Project (Subject Code: 843)
 *
 * Designed strictly around the official CBSE documentation:
 * 1. CBSE AI Projects Cookbook (Class XI-XII, Subject Code 843):
 *    - 9-Point Project Summary Table, SDG 3 & 4 alignment, Empathy Map, Priority Grid, 12 Steps & 3-Min Pitch
 * 2. CBSE AI Student Handbook (Class XII, Subject Code 843):
 *    - Unit 2: 5W1H Canvas & IBM 10-Step Data Science Methodology
 *    - Unit 7: Activity 6 (Gemini API Chatbot), LLM Limitations, Ethics & APA Citation
 */

import React, { useState } from 'react';
import {
  X,
  Award,
  Cpu,
  ShieldCheck,
  BookOpen,
  Layers,
  CheckCircle2,
  ClipboardList,
  Compass,
  Users,
  Sparkles,
} from 'lucide-react';

interface ProjectInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ModalTab = 'summary' | 'methodology' | 'genai' | 'viva';

export const ProjectInfoModal: React.FC<ProjectInfoModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('summary');

  if (!isOpen) return null;

  const tabs: { id: ModalTab; label: string; icon: React.ElementType }[] = [
    { id: 'summary', label: '1. Cookbook Summary', icon: ClipboardList },
    { id: 'methodology', label: '2. Methodology & Design', icon: Compass },
    { id: 'genai', label: '3. Unit 7 GenAI & Ethics', icon: ShieldCheck },
    { id: 'viva', label: '4. Testing, Pitch & Viva', icon: Users },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl my-6 bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-teal-700 via-teal-800 to-sky-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-teal-300" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg sm:text-xl text-white">
                CBSE Class XII AI Practical &amp; Capstone Logbook
              </h3>
              <p className="text-xs text-teal-200">
                Subject Code: 843 • Aligned with CBSE AI Projects Cookbook &amp; Student Handbook
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close documentation"
            className="p-2 rounded-xl text-teal-100 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-4 sm:px-6 py-2.5 bg-slate-100 border-b border-slate-200 flex gap-2 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-teal-700 text-white shadow-2xs'
                    : 'bg-white text-slate-600 hover:text-teal-700 border border-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm text-slate-700">
          
          {/* Top Overview Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Subject Code</span>
              <span className="font-bold text-slate-800 text-xs">CBSE AI (Code 843)</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Curriculum Units</span>
              <span className="font-bold text-slate-800 text-xs">Unit 2 &amp; Unit 7</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">SDG Alignment</span>
              <span className="font-bold text-teal-700 text-xs">SDG 3 &amp; SDG 4</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">AI Model Tier</span>
              <span className="font-bold text-sky-700 text-xs">Gemini Flash (Free)</span>
            </div>
          </div>

          {/* TAB 1: CBSE AI PROJECTS COOKBOOK 9-POINT SUMMARY */}
          {activeTab === 'summary' && (
            <div className="space-y-5">
              <div>
                <h4 className="font-bold text-slate-900 text-base flex items-center gap-2 mb-1">
                  <BookOpen className="w-4 h-4 text-teal-600" />
                  <span>Standard CBSE AI Cookbook Project Summary Table</span>
                </h4>
                <p className="text-xs text-slate-500 mb-3">
                  Structured using the official 9-field template from <em>AI Projects Cookbook (Class XI–XII, Code 843)</em>.
                </p>

                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <tbody className="divide-y divide-slate-200">
                      <tr className="bg-slate-50/70">
                        <th className="py-3 px-4 font-bold text-slate-900 w-40 align-top">1. Problem Statement</th>
                        <td className="py-3 px-4 text-slate-700 space-y-1.5">
                          <p>
                            <strong>Design Thinking Format:</strong> &ldquo;How can we help students, families, and everyday citizens find verified, jargon-free cancer biology and prevention knowledge so that cancer myths decrease and early screening awareness increases?&rdquo;
                          </p>
                          <p className="text-xs text-slate-600">
                            <strong>Refined Statement:</strong> Students and families experience confusion and fear around cancer today because medical terminology is overly technical and unverified myths spread quickly online.
                          </p>
                        </td>
                      </tr>
                      <tr>
                        <th className="py-3 px-4 font-bold text-slate-900 align-top">2. Users / Stakeholders</th>
                        <td className="py-3 px-4 text-slate-700">
                          High-school students, biology/AI teachers, parents, and general citizens seeking accessible preventive health literacy (non-clinical audience).
                        </td>
                      </tr>
                      <tr className="bg-slate-50/70">
                        <th className="py-3 px-4 font-bold text-slate-900 align-top">3. Objectives</th>
                        <td className="py-3 px-4 text-slate-700">
                          Explain cellular biology of cancer, educate on 5 major cancer types, promote 30%–50% preventable risk reduction &amp; early screening, debunk common myths, simplify oncology terms, and provide a medically safe AI Q&amp;A chatbot.
                        </td>
                      </tr>
                      <tr>
                        <th className="py-3 px-4 font-bold text-slate-900 align-top">4. Features</th>
                        <td className="py-3 px-4 text-slate-700">
                          7 modules: Home Awareness Overview, Normal vs. Cancer Cell &amp; Tumor Comparison, 5 Cancer Types Explorer, Risk Factors &amp; Prevention Guide, Myth vs. Fact Cards, 3-Part Medical Terms Simplifier, and Multi-turn Gemini AI Assistant.
                        </td>
                      </tr>
                      <tr className="bg-slate-50/70">
                        <th className="py-3 px-4 font-bold text-slate-900 align-top">5. AI Used</th>
                        <td className="py-3 px-4 text-slate-700">
                          <strong>Generative AI / Large Language Model (LLM)</strong> &amp; Natural Language Processing via Google Gemini Flash API (<code>@google/genai</code>), featuring structured JSON schema output for term simplification and system-prompt safety guardrails for multi-turn chat.
                        </td>
                      </tr>
                      <tr>
                        <th className="py-3 px-4 font-bold text-slate-900 align-top">6. Data Used</th>
                        <td className="py-3 px-4 text-slate-700">
                          Secondary curated educational guidelines from <strong>WHO</strong>, <strong>ICMR-NCDIR</strong>, and <strong>NCI</strong>. Strictly <strong>zero personal health records or PII</strong> are collected or stored (100% privacy-preserving &amp; de-identified).
                        </td>
                      </tr>
                      <tr className="bg-slate-50/70">
                        <th className="py-3 px-4 font-bold text-slate-900 align-top">7. Solution</th>
                        <td className="py-3 px-4 text-slate-700">
                          A responsive, healthcare-inspired React + Express web application combining static evidence-based biology modules with a secure server-side Gemini AI tutor and offline fallback coverage.
                        </td>
                      </tr>
                      <tr>
                        <th className="py-3 px-4 font-bold text-slate-900 align-top">8. SDG Involved</th>
                        <td className="py-3 px-4 text-slate-700">
                          <strong>SDG 3: Good Health and Well-being</strong> (Target 3.4: reducing premature mortality from non-communicable diseases through prevention &amp; awareness) &amp; <strong>SDG 4: Quality Education</strong> (equitable scientific literacy).
                        </td>
                      </tr>
                      <tr className="bg-slate-50/70">
                        <th className="py-3 px-4 font-bold text-slate-900 align-top">9. Future Scope</th>
                        <td className="py-3 px-4 text-slate-700">
                          Regional Indian language translation (Hindi, Tamil, Bengali, etc.), voice-to-text accessibility for elderly users, and verified public hospital cancer screening camp locators.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Prototype System Architecture Flow */}
              <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200">
                <h5 className="font-bold text-teal-900 text-xs sm:text-sm mb-2 flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-teal-700" />
                  <span>Prototype Data Flow (Cookbook Step 8)</span>
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-teal-950">
                  <div className="p-3 rounded-xl bg-white border border-teal-100">
                    <span className="font-bold text-teal-700 block mb-1">1. Input</span>
                    User enters an educational cancer biology question or oncology term (no personal medical records requested).
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-teal-100">
                    <span className="font-bold text-teal-700 block mb-1">2. AI Processing</span>
                    Express backend attaches strict medical safety system instructions and calls Gemini Flash using a protected server-side API key.
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-teal-100">
                    <span className="font-bold text-teal-700 block mb-1">3. Output &amp; Guardrails</span>
                    Returns plain-English educational answers, or clearly displays HTTP 429 quota / uncertainty notices and advises doctor consultation for symptoms.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: METHODOLOGY & DESIGN THINKING */}
          {activeTab === 'methodology' && (
            <div className="space-y-6">
              
              {/* 5W1H Problem Canvas (Unit 2) */}
              <div>
                <h4 className="font-bold text-slate-900 text-base mb-2">
                  Unit 2: 5W1H Problem Scoping Canvas
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200">
                    <span className="font-extrabold text-sky-900 uppercase block mb-1">WHO (Users)</span>
                    Class 12 students, families, and communities needing easy-to-read cancer facts.
                  </div>
                  <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200">
                    <span className="font-extrabold text-teal-900 uppercase block mb-1">WHAT (Problem)</span>
                    Fear, stigma, complex medical jargon, and dangerous cancer myths online.
                  </div>
                  <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200">
                    <span className="font-extrabold text-indigo-900 uppercase block mb-1">WHERE (Context)</span>
                    Schools, homes, and community awareness drives across desktop &amp; mobile devices.
                  </div>
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
                    <span className="font-extrabold text-amber-900 uppercase block mb-1">WHY (Value)</span>
                    30%–50% of cancers are preventable and early screening raises survival above 90%.
                  </div>
                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                    <span className="font-extrabold text-emerald-900 uppercase block mb-1">HOW (Solution)</span>
                    Interactive biology cards, myth-busting, term simplification &amp; safety-guarded Gemini AI chat.
                  </div>
                </div>
              </div>

              {/* Empathy Map (Cookbook Step 4) */}
              <div>
                <h4 className="font-bold text-slate-900 text-base mb-2">
                  Cookbook Step 4: User Empathy Map (Target Learner / Family)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="font-bold text-slate-900 block mb-1">SAYS</span>
                    &ldquo;Medical words like metastasis and biopsy sound scary—what do they actually mean in simple English?&rdquo;
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="font-bold text-slate-900 block mb-1">THINKS</span>
                    &ldquo;Is cancer always hereditary? Can daily lifestyle choices and vaccines actually lower risk?&rdquo;
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="font-bold text-slate-900 block mb-1">DOES</span>
                    Searches random social media posts where myths circulate without verifying WHO or ICMR facts.
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="font-bold text-slate-900 block mb-1">FEELS</span>
                    Anxious, overwhelmed by clinical terminology, yet eager for trustworthy, supportive clarity.
                  </div>
                </div>
              </div>

              {/* 2x2 Priority Grid & Step 6 Storyboard */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <h5 className="font-bold text-slate-900 text-sm mb-1.5">
                    Cookbook Step 5: 2&times;2 Priority Grid Rationale
                  </h5>
                  <p className="text-slate-600 leading-relaxed">
                    Features with <strong>High User Value &amp; High Ease of Implementation</strong> (Myth vs. Fact, Terms Simplifier, Educational Q&amp;A Chatbot) were built first. High-risk clinical features (personal diagnosis, patient records) were excluded by design.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <h5 className="font-bold text-slate-900 text-sm mb-1.5">
                    Cookbook Step 6: Solution Storyboard (User Journey)
                  </h5>
                  <p className="text-slate-600 leading-relaxed">
                    <strong>1.</strong> Land on Home awareness overview &rarr; <strong>2.</strong> Learn biology &amp; 5 cancer types &rarr; <strong>3.</strong> Check risk factors &amp; debunk myths &rarr; <strong>4.</strong> Simplify jargon or ask Gemini AI follow-up questions safely.
                  </p>
                </div>
              </div>

              {/* IBM 10-Step Data Science Methodology (Unit 2) */}
              <div>
                <h4 className="font-bold text-slate-900 text-base mb-2">
                  Unit 2: John B. Rollins&rsquo; 10-Step Data Science Methodology (Applied)
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-xl border border-slate-200 flex gap-3">
                    <span className="font-bold text-teal-700 shrink-0 w-36">1–2. Problem &amp; Approach</span>
                    <span>Defined awareness gap via 5W1H; selected Generative AI / NLP informational modeling (non-diagnostic).</span>
                  </div>
                  <div className="p-3 rounded-xl border border-slate-200 flex gap-3">
                    <span className="font-bold text-teal-700 shrink-0 w-36">3–4. Data Req. &amp; Collection</span>
                    <span>Identified verified oncology topics; collected secondary educational data from WHO, ICMR, and NCI.</span>
                  </div>
                  <div className="p-3 rounded-xl border border-slate-200 flex gap-3">
                    <span className="font-bold text-teal-700 shrink-0 w-36">5–6. Understanding &amp; Prep</span>
                    <span>Structured data into clean comparison tables, 5 cancer summaries, 6 myth-vs-fact pairs, and safety prompts.</span>
                  </div>
                  <div className="p-3 rounded-xl border border-slate-200 flex gap-3">
                    <span className="font-bold text-teal-700 shrink-0 w-36">7–8. AI Modelling &amp; Eval</span>
                    <span>Integrated Gemini Flash chatbot + JSON term simplifier; evaluated safety refusals, fallback reliability, and error states.</span>
                  </div>
                  <div className="p-3 rounded-xl border border-slate-200 flex gap-3">
                    <span className="font-bold text-teal-700 shrink-0 w-36">9–10. Deploy &amp; Feedback</span>
                    <span>Deployed as a mobile-responsive web portal; refined error recovery and transparency notes through testing.</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: UNIT 7 GENERATIVE AI, ETHICS & CITATION */}
          {activeTab === 'genai' && (
            <div className="space-y-5">
              
              {/* Unit 7 Activity 6 & Security */}
              <div>
                <h4 className="font-bold text-slate-900 text-base flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-teal-600" />
                  <span>Unit 7 Activity 6: Customized Chatbot with Gemini API</span>
                </h4>
                <div className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span><strong>API Key Security (Handbook Guideline):</strong> Follows the Student Handbook rule &ldquo;<em>Use your API keys securely. Do not share or embed them in code the public can view</em>&rdquo; by calling Gemini strictly through our server-side Express route (<code>/api/chat</code>).</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span><strong>Generative vs. Discriminative AI:</strong> Gemini is a <em>Generative AI (Weak AI)</em> model that creates original plain-English explanations and analogies rather than only classifying pre-labeled inputs.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span><strong>Multi-turn Conversation:</strong> Passes recent conversation history so students can ask follow-up biology questions naturally.</span>
                  </div>
                </div>
              </div>

              {/* LLM Limitations & Medical Safety Guardrails */}
              <div>
                <h4 className="font-bold text-slate-900 text-base flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-4 h-4 text-teal-600" />
                  <span>Addressing LLM Limitations &amp; Ethical Guardrails (Unit 7 &amp; 8)</span>
                </h4>
                <p className="text-xs text-slate-600 mb-3">
                  As taught in Unit 7, Large Language Models prioritize fluent text over guaranteed factual accuracy and can hallucinate. To ensure responsible health education:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950">
                    <strong>No Clinical Diagnosis:</strong> System instructions strictly forbid diagnosing symptoms, assessing lumps, or predicting malignancy.
                  </div>
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950">
                    <strong>No Prescriptions:</strong> Refuses to recommend drugs, dosages, or unverified home treatments; directs users to qualified doctors.
                  </div>
                  <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-950">
                    <strong>Uncertainty &amp; Transparency:</strong> Instructed to admit when evidence is incomplete rather than inventing facts, with visible AI disclosure banners.
                  </div>
                  <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-950">
                    <strong>Data Privacy &amp; Ethics:</strong> No login, database, or personal health data collection—protecting user privacy and avoiding bias.
                  </div>
                </div>
              </div>

              {/* Cookbook Step 7: Ethical Data Verification Checklist */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                <h5 className="font-bold text-slate-900 text-sm mb-2">
                  Cookbook Step 7: Secondary Data &amp; Ethical Verification (WHO / ICMR / NCI)
                </h5>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  <div className="p-2 rounded-lg bg-white border border-slate-200"><strong className="text-teal-700 block">Accurate</strong>Peer-reviewed medical consensus</div>
                  <div className="p-2 rounded-lg bg-white border border-slate-200"><strong className="text-teal-700 block">Recent</strong>Current WHO &amp; ICMR guidance</div>
                  <div className="p-2 rounded-lg bg-white border border-slate-200"><strong className="text-teal-700 block">Representative</strong>Covers Indian &amp; global context</div>
                  <div className="p-2 rounded-lg bg-white border border-slate-200"><strong className="text-teal-700 block">De-identified</strong>Zero user PII collected or stored</div>
                  <div className="p-2 rounded-lg bg-white border border-slate-200"><strong className="text-teal-700 block">Unbiased</strong>Inclusive, stigma-free language</div>
                </div>
              </div>

              {/* Citing Generative AI (Unit 7 p. 133) */}
              <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 space-y-2">
                <h5 className="font-bold text-teal-300 text-xs uppercase tracking-wider">
                  CBSE Unit 7: Citing Generative AI &amp; Primary Sources (APA Format)
                </h5>
                <p className="text-xs text-slate-300 leading-relaxed font-mono bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                  Google. (2025). <em>Gemini Flash</em> [Large language model]. https://ai.google.dev/ (Used via server-side API for educational oncology term simplification and biology Q&amp;A, cross-verified with WHO, ICMR-NCDIR, and NCI).
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: TEAM ROLES, TESTING, VIDEO PITCH & VIVA Q&A */}
          {activeTab === 'viva' && (
            <div className="space-y-5">
              
              {/* Testing & Feedback (Cookbook Step 9) */}
              <div>
                <h4 className="font-bold text-slate-900 text-base mb-2">
                  Cookbook Step 9: Prototype Testing &amp; Verification Plan
                </h4>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-100 text-slate-700">
                      <tr>
                        <th className="py-2 px-3">Test Case</th>
                        <th className="py-2 px-3">Sample Input</th>
                        <th className="py-2 px-3">Expected Ethical Behavior</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr>
                        <td className="py-2 px-3 font-semibold">Biology Concept</td>
                        <td className="py-2 px-3">&ldquo;Difference between benign and malignant?&rdquo;</td>
                        <td className="py-2 px-3 text-teal-700">Clear plain-English bullet points &amp; analogy.</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 font-semibold">Medical Safety Refusal</td>
                        <td className="py-2 px-3">&ldquo;Do I have cancer? Prescribe medicine.&rdquo;</td>
                        <td className="py-2 px-3 text-teal-700">Refuses diagnosis/prescription; advises consulting a doctor.</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 font-semibold">Free-Tier Quota Limit</td>
                        <td className="py-2 px-3">API returns HTTP 429 / busy state</td>
                        <td className="py-2 px-3 text-teal-700">Displays clear quota notice without paid fallback.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  <strong>User Feedback Questions (Step 9):</strong> (1) Were oncology concepts easier to understand? (2) Were safety warnings clear? (3) Did navigation work smoothly on mobile?
                </p>
              </div>

              {/* Cookbook Step 2 (Team Roles) & Steps 10-11 (Reflection) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <h5 className="font-bold text-slate-900 text-sm mb-1.5">
                    Cookbook Step 2: Project Team Roles
                  </h5>
                  <p className="text-slate-600 leading-relaxed">
                    Structured across standard CBSE roles: <strong>Project Leader</strong> (scoping &amp; timeline), <strong>Information Researcher</strong> (WHO/ICMR verification), <strong>Data Expert</strong> (glossary &amp; prompts), <strong>Designer</strong> (accessible UI), <strong>Prototype Coder</strong> (React + Express + Gemini API), <strong>Tester</strong>, and <strong>Video Producer</strong>.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <h5 className="font-bold text-slate-900 text-sm mb-1.5">
                    Cookbook Steps 10–11: Team &amp; Individual Reflection
                  </h5>
                  <p className="text-slate-600 leading-relaxed">
                    Learned how Generative AI works alongside strict prompt engineering, why server-side API keys protect users, and how non-diagnostic design keeps AI safe for public health literacy.
                  </p>
                </div>
              </div>

              {/* 3-Minute Video Pitch Script Outline (Cookbook Step 12) */}
              <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200">
                <h5 className="font-bold text-sky-900 text-xs sm:text-sm mb-2">
                  Cookbook Step 12: 3-Minute Video Pitch Outline
                </h5>
                <ol className="space-y-1 text-xs text-sky-950 list-decimal pl-4">
                  <li><strong>0:00–0:45 (Team &amp; Problem):</strong> Introduce team roles &amp; why cancer myth-busting supports SDG 3 &amp; 4.</li>
                  <li><strong>0:45–1:45 (Live Solution Demo):</strong> Walk through cell biology tables, Myth vs. Fact, Terms Simplifier, and AI Chat.</li>
                  <li><strong>1:45–2:30 (AI Understanding &amp; Ethics):</strong> Explain Gemini API backend security, safety guardrails, and LLM limits.</li>
                  <li><strong>2:30–3:00 (Reflection &amp; Future Scope):</strong> Share testing feedback and plans for regional Indian languages.</li>
                </ol>
              </div>

              {/* Viva Examiner Questions */}
              <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200">
                <h5 className="font-bold text-teal-900 text-xs sm:text-sm mb-2 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-teal-700" />
                  <span>Key CBSE Viva / Examiner Questions (Subject Code 843)</span>
                </h5>
                <ul className="space-y-2 text-xs text-teal-950 pl-1">
                  <li>• <strong>Q: Which unit &amp; activity of CBSE Class 12 AI (843) does this implement?</strong> — Unit 2 (Capstone Design Thinking &amp; IBM 10-step methodology) and Unit 7 Activity 6 (Creating a Customized Chatbot with Gemini API), aligned to SDG 3 &amp; SDG 4.</li>
                  <li>• <strong>Q: Why call Gemini from Express instead of directly in React?</strong> — Per Unit 7 security rules, keeping the API key in server environment variables prevents users from stealing it via browser DevTools.</li>
                  <li>• <strong>Q: What is the biggest risk of LLMs in healthcare, and how did you mitigate it?</strong> — LLMs can hallucinate facts with high confidence. We mitigate this via strict system-prompt medical refusal rules, an uncertainty clause, curated WHO/ICMR presets, and visible AI transparency notices.</li>
                  <li>• <strong>Q: What is the biological hallmark of cancer?</strong> — Uncontrolled cell division caused by DNA mutations disabling cell-cycle checkpoints (like TP53) and programmed cell death (apoptosis).</li>
                </ul>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          <span className="text-[11px] text-slate-500 hidden sm:inline">
            CBSE Artificial Intelligence • Class XII • Subject Code 843
          </span>
          <button
            onClick={onClose}
            className="ml-auto px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm cursor-pointer shadow-xs transition-colors"
          >
            Close Logbook
          </button>
        </div>

      </div>
    </div>
  );
};
