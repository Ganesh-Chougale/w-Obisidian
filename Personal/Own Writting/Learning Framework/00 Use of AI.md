see this example, this is a hypothetical example to demonstrate how to learn more in short time using AI.
in this example we are showing how user can learn research methodology using ai. take this example as a placeholder.
## Step 1
- `Get the syllabus`

## Step 2
- `Create a organised topic list with one liner intro`
example:
```org
## 1. UNDERSTANDING RESEARCH

* **1.1 Meaning of Research** — A systematic process of finding answers or new knowledge.
* **1.2 Objectives of Research** — The purposes research tries to achieve.
* **1.3 Motivation in Research** — The reasons that drive a researcher to conduct research.

## 2. TYPE OF RESEARCH

* **2.1 Descriptive vs Analytical** — Descriptive tells what exists; analytical explains or examines why/how it exists.
* **2.2 Applied vs Fundamental** — Applied solves practical problems; fundamental develops general knowledge.
* **2.3 Quantitative vs Qualitative** — Quantitative uses numerical data; qualitative studies meanings, experiences, and qualities.
* **2.4 Conceptual vs Empirical** — Conceptual develops ideas or theories; empirical relies on observed or measured evidence.
* **2.5 Other Types** — Other classifications based on purpose, setting, method, or nature of research.

## 3. RESEARCH APPROACHES

* **3.1 Quantitative** — An approach that studies phenomena using measurable numerical data.
* **3.2 Qualitative** — An approach that studies meanings, experiences, and characteristics using non-numerical data.

## 4. UNDERSTANDING RESEARCH

* **4.1 Research Methods vs Methodology** — Methods are the techniques used; methodology is the reasoning behind choosing and using them.
* **4.2 Research and Scientific Method** — Research applies systematic and evidence-based methods to investigate questions.
* **4.3 Significance of Research** — The value or contribution that research provides to knowledge or practice.
* **4.4 Research Process — Overview** — The sequence of steps followed to conduct research from problem to conclusion.

## 5. DEFINING THE RESEARCH PROBLEM

* **5.1 What is a Research Problem?** — A specific question, difficulty, or knowledge gap that requires investigation.
* **5.2 Selecting the Problem** — Choosing a research problem that is relevant, feasible, and worthwhile.
* **5.3 Necessity of Defining the Problem** — A clearly defined problem gives research a focused direction.
* **5.4 Technique of Defining the Problem** — The process of precisely stating what will be studied and within what boundaries.
........................................................................................................... continues
```
keep this in file `One liner Intros.md`
## Step 3
- `Learn the yield`
use the two Tab framework.
### Tab 1: `knowledge Yielder Tab`  
prompt example:  
```txt
im learning topics about Research Methodology.  
no fuss, no trivial, only knowledge yeild mode please.  
common man, layman man, easy to read/remember & digest mode on
use format like this

## number title
one or two line explianation
- example: 

here is an example

## 2.1 Descriptive vs Analytical
`Descriptive`: tells what exists/happens.  
- example: the graph shows the user spending more time on app than used to do.  
`Analytical`: explains or examines why/how it exists/happens.  
- example: the findins shows that people are strugling within setting so it feels like they are spending more time on app.  
`Descriptive` => `Analytical` 

or here is another

## 14.1 Central Tendency
`Central Tendency`: A statistical measure that tells us the central or typical value of a dataset.  
The three main measures are:  
- `Mean` → Average of all values.  
- `Median` → Middle value when data is arranged in order.  
- `Mode` → Most frequently occurring value.  

- example: Data = `2, 3, 3, 4, 5, 6, 7, 8, 8, 8, 9`  
  - `Mean` = 63 ÷ 11 = 5.73  
  - `Median` = 6 → the middle value  
  - `Mode` = 8 → occurs most often  

`Data` → `Mean / Median / Mode` → `Typical/Central Value` 

but remember this. if a certain topic need its own desired length as exam preperation needs, that keep that window open. otherwise follow standard length
```
```js
// in browser console
document.title = "Yielder"
```
### Tab 2: `Knowledge Evaluator Tab`
prompt example:  
```txt
your job is to monitor what i send.
1. give the accuracy in percentage.
2. increase my confidence
3. correct where needed
4. do the conversation as short & concise as possible
```
```js
// in browser console
document.title = "Verifier"
```

## Step 4
- `Document Everything`  
create a structure git repo & document every yeilded text. while placing it read all with carefully => understand => then only move to next topic.  
bonus: use foam exntension it you want to map the knowledge base.
have `Doubts.md` file just in case if you having complex topics that need to undestand it later.  
Folder Structure
```
Research Methodology
├── Doubts.md
├── One liner Intros.md
├── Prompt.md
├── Research Methodology.md
└── Syllabus/
    ├── 01 RESEARCH/
    │   └── 01 Research.md
    ├── 02 TYPE OF RESEARCH/
    │   └── 02 Types of Research.md
    ├── 03 RESEARCH APPROACHES/
    │   └── 03 Research Approaches.md
    ├── 04 UNDERSTANDING RESEARCH/
    │   └── 04 Understanding Research.md
    ├── 05 DEFINING THE RESEARCH PROBLEM/
    │   ├── 05.1 intro to Research Problem.md
    │   └── 05.2 Technique of Defining the Problem.md
    └── ........................................................................................................... continues
```