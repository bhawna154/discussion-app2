const questionForm = document.getElementById('questionForm');
const questionList = document.getElementById('questionList');
const rightPane = document.getElementById('rightPane');
const newQuestionBtn = document.getElementById('newQuestionBtn');
const searchInput = document.getElementById('searchInput');

let questions = [];

questionForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const title = document.getElementById('questionTitle').value.trim();
  const text = document.getElementById('questionText').value.trim();
  if (!title || !text) return;

  questions.push({ title, text, responses: [], votes: 0 });
  renderQuestions();
  questionForm.reset();
});

function renderQuestions(filter = "") {
  questionList.innerHTML = "";
  const filtered = questions
    .filter(q => q.title.toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => b.votes - a.votes);

  if (filtered.length === 0) {
    questionList.innerHTML = "<p>No questions found.</p>";
    return;
  }

  filtered.forEach((q, index) => {
    const div = document.createElement('div');
    div.className = "question-box";
    div.innerHTML = `
      <strong>${q.title}</strong>
      <p>Votes: ${q.votes}</p>
      <div class="vote-controls">
        <button onclick="voteQuestion(${index}, 1)">Upvote</button>
        <button onclick="voteQuestion(${index}, -1)">Downvote</button>
      </div>
    `;
    div.onclick = () => showQuestionDetail(index);
    questionList.appendChild(div);
  });
}

function showQuestionDetail(index) {
  const q = questions[index];
  rightPane.innerHTML = `
    <h2>${q.title}</h2>
    <p>${q.text}</p>
    <button onclick="resolveQuestion(${index})">Resolve</button>
    <h3>Responses</h3>
    <div id="responseList">
      ${q.responses.map((r, i) => `
        <div class="response">
          <strong>${r.name}</strong>: ${r.comment}
          <div class="vote-controls">
            <button onclick="voteResponse(${index}, ${i}, 1)">Upvote</button>
            <button onclick="voteResponse(${index}, ${i}, -1)">Downvote</button>
            <span>Votes: ${r.votes}</span>
          </div>
        </div>
      `).join('')}
    </div>
    <h4>Add a Response</h4>
    <form onsubmit="addResponse(event, ${index})">
      <input type="text" id="responderName" placeholder="Your Name" required />
      <textarea id="responderComment" placeholder="Your Response" required></textarea>
      <button type="submit">Submit</button>
    </form>
  `;
}

function addResponse(e, qIndex) {
  e.preventDefault();
  const name = document.getElementById('responderName').value.trim();
  const comment = document.getElementById('responderComment').value.trim();
  if (!name || !comment) return;

  questions[qIndex].responses.push({ name, comment, votes: 0 });
  showQuestionDetail(qIndex);
}

function resolveQuestion(index) {
  questions.splice(index, 1);
  showQuestionForm();
  renderQuestions();
}

function showQuestionForm() {
  rightPane.innerHTML = `
    <h2>Ask a Question</h2>
    <form id="questionForm">
      <input type="text" id="questionTitle" placeholder="Title" required />
      <textarea id="questionText" placeholder="Your question..." required></textarea>
      <button type="submit">Submit</button>
    </form>
  `;
  document.getElementById('questionForm').addEventListener('submit', questionForm.onsubmit);
}

function voteQuestion(index, change) {
  questions[index].votes += change;
  renderQuestions(searchInput.value);
}

function voteResponse(qIndex, rIndex, change) {
  questions[qIndex].responses[rIndex].votes += change;
  showQuestionDetail(qIndex);
}

newQuestionBtn.addEventListener('click', showQuestionForm);

searchInput.addEventListener('input', () => {
  renderQuestions(searchInput.value);
});
