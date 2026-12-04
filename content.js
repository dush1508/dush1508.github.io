// Edit this file to update your profile. Research in preparation is separate from published work.
window.PROFILE = {
  "firstName": "Dushyant",
  "lastName": "Bharadwaj",
  "subtitle": "",
  "photo": "assets/dushyant-2026.jpg",
  "email": "db50@illinois.edu",
  "socials": {
    "LinkedIn": "https://www.linkedin.com/in/dushyant-bharadwaj-497215221/",
    "DBLP": "https://dblp.org/pid/417/7517.html"
  },
  "cv": "assets/Dushyant_Bharadwaj_CV.pdf",
  "about": [
    "I am a master's student at the University of Illinois Urbana-Champaign (UIUC), advised by Prof. Charith Mendis and Prof. Gagandeep Singh.",
    "My research lies at the intersection of programming languages, formal methods, and compilers, with the aim of scaling formal guarantees to large, real-world systems. To that end, I have specialized neural network certifiers to scale precise analysis to networks with millions of neurons. I am also extending automated joint synthesis of programs and proofs from individual programs to compilers.",
    "Before joining UIUC, I earned a B.S. in Computer Science from the University of California, Irvine (UCI) in 2025, graduating cum laude. At UCI, I conducted research with the Dutt Research Group."
  ],
  "affiliations": {
    "University of Illinois Urbana-Champaign": "https://siebelschool.illinois.edu/",
    "Charith Mendis": "https://charithmendis.com/",
    "Gagandeep Singh": "https://ggndpsngh.github.io/"
  },
  "news": [
    {
      "date": "Nov 2026",
      "text": "ConstraintFlow is on arXiv and will be presented at TPSA @ POPL 2027.",
      "links": {
        "arXiv": "https://arxiv.org/abs/2612.00064",
        "code": "https://github.com/uiuc-focal-lab/constraintflow"
      }
    },
    {
      "date": "Nov 2026",
      "text": "Scepter is on arXiv.",
      "links": {
        "arXiv": "https://arxiv.org/abs/2611.33259",
        "code": "https://github.com/uiuc-focal-lab/constraintflow"
      }
    },
    {
      "date": "Jul 2026",
      "text": "Presented RuleFlow at the DARPA MOCHA PI Meeting.",
      "links": {}
    },
    {
      "date": "Jul 2026",
      "text": "RuleFlow: Learning Reusable Program Transformations via LLM-Guided Rule Synthesis appears at COLM 2026.",
      "links": {
        "paper": "https://openreview.net/forum?id=Zmh7XeI4h2",
        "code": "https://github.com/ADAPT-uiuc/RuleFlow"
      }
    },
    {
      "date": "Jan 2026",
      "text": "Organizing the UIUC Compiler Seminar in Spring and Fall 2026.",
      "links": {
        "seminar": "https://compilerseminar.web.illinois.edu/"
      }
    },
    {
      "date": "Dec 2025",
      "text": "Research Assistant (RA) under Prof. Charith Mendis at UIUC.",
      "links": {}
    },
    {
      "date": "Aug 2025",
      "text": "Joined the Master of Computer Science (MCS) program at UIUC.",
      "links": {}
    },
    {
      "date": "Jun 2025",
      "text": "Graduated in Computer Science from the University of California, Irvine.",
      "links": {}
    }
  ],
  "research": [
    {
      "title": "Scaling Program Analysis",
      "description": "Precise program analyses often become intractable on large workloads. I build techniques that keep them efficient as the systems they analyze grow.",
      "projects": [
        {
          "title": "Scepter",
          "description": "Scepter scales precise DNN certification by specializing certifiers to each network through a novel structural semantics. Certifying different properties of the same network repeats structural computation, which depends only on the network. Scepter performs this work once ahead of certification and produces a program of pure tensor operations, which it further optimizes through kernel fusion and static analysis. It handles networks with up to 153× more neurons than existing implementations, with up to 44× speedups and 2.6× less peak memory.",
          "status": "Under review at PLDI 2027, arXiv:2611.33259",
          "image": "assets/scepter-stage-bold.svg",
          "imageAlt": "An execution of tensor operations is split into descriptor computations performed before certification and a residual program that consumes every descriptor as a constant and processes payloads at run time.",
          "showImage": true,
          "links": {
            "arXiv": "https://arxiv.org/abs/2611.33259",
            "GitHub": "https://github.com/uiuc-focal-lab/constraintflow"
          },
          "imageLink": "assets/scepter-stage-bold.svg",
          "subtitle": "Fast and Scalable Abstract Interpretation for Deep Neural Networks"
        }
      ]
    },
    {
      "title": "Scaling Joint Synthesis",
      "description": "Joint synthesis uses LLMs to write a program together with a machine-checked proof of its correctness. I am scaling it to larger systems, starting with compilers.",
      "projects": [
        {
          "title": "RuleFlow",
          "description": "RuleFlow automates the construction of rewrite rules, a ubiquitous optimization technique in compilers. LLMs propose rewrites for Pandas programs, and RuleFlow tests each one for correctness and speedup. It then generalizes the rewrites that pass into reusable rules through a neurosymbolic pipeline, and the compiler applies those rules without further LLM calls. On PandasBench, a suite of 102 real-world notebooks, RuleFlow produces code up to 4.3× faster than the previous state-of-the-art optimizer.",
          "status": "",
          "image": "assets/ruleflow.png",
          "imageAlt": "RuleFlow architecture: SnippetGen discovers optimizations, RuleGen generalizes rewrite rules, and CodeGen applies them to test-time notebooks.",
          "showImage": true,
          "links": {
            "COLM 2026": "https://openreview.net/forum?id=Zmh7XeI4h2",
            "GitHub": "https://github.com/ADAPT-uiuc/RuleFlow"
          },
          "imageLink": "assets/ruleflow-diagram.pdf",
          "subtitle": "Learning Reusable Program Transformations via LLM-Guided Rule Synthesis"
        },
        {
          "title": "JUNO",
          "subtitle": "Synthesizing Verified Compilers",
          "description": "JUNO synthesizes verified compilers for any domain-specific language. It first constructs a verified compiler through proof decomposition. It then searches the space of correct compilers through feedback-directed refinement, balancing compilation time, the runtime of the generated code, and token cost.",
          "status": "In progress",
          "showImage": false,
          "links": {}
        }
      ]
    }
  ],
  "publications": [
    {
      "title": "RuleFlow: Learning Reusable Program Transformations via LLM-Guided Rule Synthesis",
      "authors": "Avaljot Singh*, Dushyant Bharadwaj*, Stefanos Baziotis, Kaushik Varadharajan, Charith Mendis",
      "venue": "Conference on Language Modeling (COLM), 2026",
      "note": "* Equal contribution.",
      "abstract": "RuleFlow combines LLM-based optimization discovery with compiler-based deployment. It generalizes program-specific optimizations into reusable rewrite rules, allowing a compiler to optimize new Pandas programs without repeated LLM calls.",
      "links": {
        "Paper": "https://openreview.net/forum?id=Zmh7XeI4h2",
        "Code": "https://github.com/ADAPT-uiuc/RuleFlow"
      }
    },
    {
      "title": "ConstraintFlow: Specifying, Verifying, and Executing DNN Certifiers",
      "authors": "Avaljot Singh, Yasmin Chandini Sarita, Qiuhan Gu, Dushyant Bharadwaj, Heng Zhong, Aditya Mishra, Charith Mendis, Gagandeep Singh",
      "venue": "TPSA @ POPL 2027",
      "abstract": "",
      "links": {
        "arXiv": "https://arxiv.org/abs/2612.00064",
        "Code": "https://github.com/uiuc-focal-lab/constraintflow"
      }
    },
    {
      "title": "CoSense: Context- and Noise-Aware Object Detection in Autonomous Driving With Synthetic Data Generation",
      "authors": "Hamidreza Alikhani, Dushyant Bharadwaj, Hangyeol Jung, Nikil Dutt",
      "venue": "IEEE Embedded Systems Letters, vol. 18, no. 4, pp. 288–291, 2026",
      "abstract": "",
      "links": {
        "IEEE Xplore": "https://ieeexplore.ieee.org/document/11260471",
        "DOI": "https://doi.org/10.1109/LES.2025.3634531"
      }
    },
    {
      "title": "Fast and Scalable Abstract Interpretation for Deep Neural Networks",
      "authors": "Avaljot Singh*, Dushyant Bharadwaj*, Yasmin Chandini Sarita, Heng Zhong, Charith Mendis, Gagandeep Singh",
      "venue": "Under review at PLDI 2027, arXiv:2611.33259",
      "note": "* Equal contribution.",
      "abstract": "",
      "links": {
        "arXiv": "https://arxiv.org/abs/2611.33259",
        "Code": "https://github.com/uiuc-focal-lab/constraintflow"
      }
    }
  ],
  "workInProgress": [],
  "education": [
    {
      "dates": "Aug 2025 – May 2027 (Expected)",
      "title": "Master of Computer Science (MCS)",
      "organization": "University of Illinois Urbana-Champaign",
      "detail": "Advisors: Prof. Charith Mendis, Prof. Gagandeep Singh"
    },
    {
      "dates": "Aug 2023 – June 2025",
      "title": "B.S. in Computer Science, Cum Laude",
      "organization": "University of California, Irvine",
      "detail": "Advisor: Prof. Nikil Dutt · Phi Beta Kappa"
    }
  ],
  "experience": [
    {
      "dates": "Fall 2025 – Present",
      "title": "Graduate Research",
      "organization": "University of Illinois Urbana-Champaign",
      "detail": "Research on program optimization, compiler techniques, and efficient neural network certification."
    },
    {
      "dates": "At UC Irvine",
      "title": "Undergraduate Research",
      "organization": "University of California, Irvine",
      "detail": "Research experience in efficient and reliable machine learning systems, including work on CoSense."
    }
  ],
  "service": [
    {
      "dates": "Spring & Fall 2026",
      "title": "Organizer, UIUC Compiler Seminar",
      "organization": "University of Illinois Urbana-Champaign",
      "detail": ""
    }
  ],
  "office": [
    "Room 2107",
    "Siebel Center for Computer Science",
    "201 N. Goodwin Avenue",
    "Urbana, IL 61801"
  ],
  "aboutLinks": {
    "Prof. Charith Mendis": "https://charithmendis.com/",
    "Prof. Gagandeep Singh": "https://ggndpsngh.github.io/",
    "Dutt Research Group": "https://duttgroup.ics.uci.edu/",
    "University of Illinois Urbana-Champaign (UIUC)": "https://siebelschool.illinois.edu/",
    "University of California, Irvine (UCI)": "https://ics.uci.edu/",
    "Campuswide Honors Collegium (CHC)": "https://catalogue.uci.edu/honors/",
    "ICS Honors Program": "https://ics.uci.edu/honors/",
    "Phi Beta Kappa": "https://phibetakappa.uci.edu"
  }
};
