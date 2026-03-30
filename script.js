const nameInput = document.getElementById("nameInput");
const titleInput = document.getElementById("titleInput");
const updateProfileBtn = document.getElementById("updateProfileBtn");
const randomHobbyBtn = document.getElementById("randomHobbyBtn");
const viewCountBtn = document.getElementById("viewCountBtn");

const profileName = document.getElementById("profileName");
const profileTitle = document.getElementById("profileTitle");
const hobbyText = document.getElementById("hobbyText");
const viewCount = document.getElementById("viewCount");

const hobbies = [
  "Playing cricket",
  "Traveling to new places",
  "Listening to music",
  "Exploring web design",
  "Watching movies",
  "Learning new technologies"
];

// Update profile info using user input
updateProfileBtn.addEventListener("click", () => {
  const newName = nameInput.value.trim();
  const newTitle = titleInput.value.trim();

  if (newName === "" && newTitle === "") {
    alert("Please enter a name or title to update.");
    return;
  }

  if (newName !== "") {
    profileName.textContent = newName;
  }

  if (newTitle !== "") {
    profileTitle.textContent = newTitle;
  }

  nameInput.value = "";
  titleInput.value = "";
});

// Show random hobby using array
randomHobbyBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * hobbies.length);
  hobbyText.textContent = hobbies[randomIndex];
});

// Closure for profile views counter
const createViewCounter = () => {
  let count = 0;

  return () => {
    count++;
    viewCount.textContent = count;
  };
};

const incrementViews = createViewCounter();

viewCountBtn.addEventListener("click", () => {
  incrementViews();
});