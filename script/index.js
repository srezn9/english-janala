
// lesson data generate
function loadData (){

    document.getElementById("no-vocab-message").classList.add("hidden");
    
    fetch('https://openapi.programming-hero.com/api/levels/all')
.then(response => response.json())
.then(data => {
    // console.log(data);
    displayData(data.data);
   
} );

}
loadData();

// show buttons

function displayData(data) {
    const lessonContainer = document.getElementById("lesson-container");
    lessonContainer.innerHTML = "";

    for (let element of data) {
        const dataDiv = document.createElement("div");
        dataDiv.innerHTML = `<button id="btn-${element.id}" class="btn btn-outline btn-primary lesson-btn">
            <img src="./assets/fa-book-open.png" alt=""> Lesson-${element.level_no}
        </button>`;
        lessonContainer.append(dataDiv);

        const button = document.getElementById(`btn-${element.id}`);
        button.addEventListener("click", () => {
            setActiveLesson(button);
            loadWords(element.level_no);
        });
    }
}

// highlight the active lesson button
function setActiveLesson(activeButton) {
    document.querySelectorAll(".lesson-btn").forEach(btn => {
        btn.classList.remove("btn-active"); 
    });
    activeButton.classList.add("btn-active");
}

const style = document.createElement("style");
style.innerHTML = `
    .btn-active {
        background-color: #1d4ed8 !important; /* Change color */
        color: white !important;
        border-color: #1e40af !important;
    }
`;
document.head.appendChild(style);


// lesson button load words.

function loadWords(levelId) {
    // hide the default msg
    document.getElementById("default-message").style.display = "none";
    // select no vocab

    const noVocabMessage = document.getElementById("no-vocab-message");

    const wordsContainer = document.getElementById("words-container");
    wordsContainer.innerHTML = `<div id="loading-spinner" class=" col-span-full flex justify-center items-center">
            <div class="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>`;

    fetch(`https://openapi.programming-hero.com/api/level/${levelId}`)
        .then(response => response.json())
        .then(data => {
            console.log("API Response:", data);
            // clear loading text
            wordsContainer.innerHTML = ""; 

            if (levelId === 4 || levelId === 7){
                noVocabMessage.classList.remove("hidden");
            } else {
                noVocabMessage.classList.add("hidden");
            }

            if (data.data && data.data.length > 0) {
                wordsContainer.classList.add("grid", "grid-cols-1", "sm:grid-cols-2", "lg:grid-cols-3", "gap-6", "mt-6");

                data.data.forEach(item => {

                    const word = item.word?.trim() || "Unknown Word";
                    const meaning = item.meaning?.trim() || "No meaning available";

                    const wordDiv = document.createElement("div");
                    wordDiv.className = "bg-white border border-gray-300 shadow-md rounded-xl p-6 text-center flex flex-col items-center justify-center min-h-[50vh] w-full";
                    
                    wordDiv.innerHTML = `
                        <h3 class="text-2xl font-bold text-gray-800">${word}</h3>
                        <p class="text-gray-600 text-sm mt-2">Meaning / Pronunciation</p>
                        <p class="text-lg font-medium text-gray-700 mt-1">"${meaning}"</p>
                        <div class="flex gap-20 mt-4">
                            <button data-id="${item.id}"class="details-btn btn">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
</svg>

                            </button>
                            <button class="btn">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
</svg>

                            </button>
                        </div>
                    `;
                    wordsContainer.append(wordDiv);
                });

                document.querySelectorAll(".details-btn").forEach(button => {
                    button.addEventListener("click", () => {
                        fetchWordDetails(button.dataset.id);
                    });
                });

            } else {
                noVocabMessage.classList.remove("hidden");
            }
        })
        .catch(error => {
            wordsContainer.innerHTML = "<p class='text-center text-red-500'>Error loading words.</p>";
            console.error("Error fetching words:", error);
        });
}


// api3 word details 
function fetchWordDetails(wordId) {
    fetch(`https://openapi.programming-hero.com/api/word/${wordId}`)
        .then(response => response.json())
        .then(data => {
            console.log("API-03 Response:", data);

            if (data.status === true && data.data) {
              
             document.getElementById("modal-word").textContent = data.data.word;
                document.getElementById("modal-pronunciation").textContent =data.data.pronunciation || "No pronunciation available";
            document.getElementById("modal-example").textContent = data.data.sentence || "No example sentence available";
                document.getElementById("modal-synonyms").textContent = data.data.synonyms?.join(", ") || "";
                
                // modal
                document.getElementById("details-modal").classList.remove("hidden");
            } else {
                alert("Word details not found!");
            }
        })
        .catch(error => {
            console.error("Error fetching word details:", error);
            alert("Failed to load word details.");
        });
}
// modal button close

document.getElementById("close-modal").addEventListener("click", () => {
    document.getElementById("details-modal").classList.add("hidden");
});








// smooth scrolling 
document.querySelector("a[href='#faq']").addEventListener("click", function (event) {
    event.preventDefault(); 
    document.getElementById("faq").scrollIntoView({ behavior: "smooth" });
});


document.querySelector("a[href='#vocab']").addEventListener("click", function (event) {
    event.preventDefault(); 
    document.getElementById("vocab").scrollIntoView({ behavior: "smooth" });
});



// login form
    function handleLogin(event) {
    event.preventDefault(); 

    const nameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    
    const name = nameInput.value.trim();
    const correctPassword = "123456"; 

    if (!name) {
        alert("Please enter your name");
        return;
    }

    if (passwordInput.value !== correctPassword) {
        alert("Incorrect password");
        return;
    }

    alert("Login successful! Welcome, " + name);

   }

    // to attach the function to form submit
    document.getElementById("loginForm").addEventListener("submit", handleLogin);




