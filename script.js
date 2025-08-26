// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize all components
    initializeNavigation();
    initializeQuiz();
    initializeCarousel();
    initializeAPI();
    initializeSmoothScrolling();
}

// ===== NAVIGATION =====
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// ===== QUIZ FUNCTIONALITY =====
function initializeQuiz() {
    const quizData = [
        {
            question: "What does CSS stand for?",
            answers: [
                "Creative Style Sheets",
                "Cascading Style Sheets",
                "Computer Style Sheets",
                "Colorful Style Sheets"
            ],
            correct: 1
        },
        {
            question: "Which HTML tag is used for the largest heading?",
            answers: ["<h1>", "<h6>", "<header>", "<heading>"],
            correct: 0
        },
        {
            question: "What is the correct way to declare a JavaScript variable?",
            answers: [
                "variable myVar;",
                "var myVar;",
                "declare myVar;",
                "myVar variable;"
            ],
            correct: 1
        },
        {
            question: "Which CSS property controls the text size?",
            answers: ["font-style", "text-size", "font-size", "text-style"],
            correct: 2
        },
        {
            question: "What does API stand for?",
            answers: [
                "Application Programming Interface",
                "Advanced Programming Interface",
                "Application Process Interface",
                "Automated Programming Interface"
            ],
            correct: 0
        }
    ];

    let currentQuestion = 0;
    let score = 0;
    let selectedAnswer = null;

    const questionEl = document.getElementById('question');
    const answersEl = document.getElementById('answers');
    const submitBtn = document.getElementById('submit-btn');
    const nextBtn = document.getElementById('next-btn');
    const progressEl = document.getElementById('progress');
    const questionCounterEl = document.getElementById('question-counter');
    const quizContainer = document.querySelector('.quiz-container');
    const quizResults = document.getElementById('quiz-results');
    const finalScoreEl = document.getElementById('final-score');
    const restartBtn = document.getElementById('restart-btn');

    function loadQuestion() {
        const current = quizData[currentQuestion];
        questionEl.textContent = current.question;
        answersEl.innerHTML = '';
        selectedAnswer = null;
        
        current.answers.forEach((answer, index) => {
            const li = document.createElement('li');
            li.className = 'answer-item';
            li.textContent = answer;
            li.addEventListener('click', () => selectAnswer(li, index));
            answersEl.appendChild(li);
        });

        // Update progress
        const progress = ((currentQuestion + 1) / quizData.length) * 100;
        progressEl.style.width = progress + '%';
        questionCounterEl.textContent = `${currentQuestion + 1} of ${quizData.length}`;

        // Reset buttons
        submitBtn.disabled = true;
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    }

    function selectAnswer(element, index) {
        // Remove previous selection
        document.querySelectorAll('.answer-item').forEach(item => {
            item.classList.remove('selected');
        });

        // Add selection to clicked item
        element.classList.add('selected');
        selectedAnswer = index;
        submitBtn.disabled = false;
    }

    function submitAnswer() {
        if (selectedAnswer === null) return;

        const correct = quizData[currentQuestion].correct;
        const answerItems = document.querySelectorAll('.answer-item');

        answerItems.forEach((item, index) => {
            if (index === correct) {
                item.classList.add('correct');
            } else if (index === selectedAnswer && index !== correct) {
                item.classList.add('incorrect');
            }
        });

        if (selectedAnswer === correct) {
            score++;
        }

        submitBtn.style.display = 'none';
        
        if (currentQuestion < quizData.length - 1) {
            nextBtn.style.display = 'inline-block';
        } else {
            setTimeout(showResults, 1000);
        }
    }

    function nextQuestion() {
        currentQuestion++;
        loadQuestion();
    }

    function showResults() {
        quizContainer.style.display = 'none';
        quizResults.style.display = 'block';
        
        const percentage = Math.round((score / quizData.length) * 100);
        let message = '';
        
        if (percentage >= 80) {
            message = 'Excellent! You\'re a web development expert! 🎉';
        } else if (percentage >= 60) {
            message = 'Good job! You have solid knowledge! 👍';
        } else if (percentage >= 40) {
            message = 'Not bad! Keep learning and practicing! 📚';
        } else {
            message = 'Keep studying! You\'ll get better! 💪';
        }
        
        finalScoreEl.innerHTML = `
            <p class="score">You scored ${score} out of ${quizData.length} (${percentage}%)</p>
            <p class="message">${message}</p>
        `;
    }

    function restartQuiz() {
        currentQuestion = 0;
        score = 0;
        selectedAnswer = null;
        quizContainer.style.display = 'block';
        quizResults.style.display = 'none';
        loadQuestion();
    }

    // Event listeners
    if (submitBtn) {
        submitBtn.addEventListener('click', submitAnswer);
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', nextQuestion);
    }
    if (restartBtn) {
        restartBtn.addEventListener('click', restartQuiz);
    }

    // Load first question
    loadQuestion();
}

// ===== CAROUSEL FUNCTIONALITY =====
function initializeCarousel() {
    const track = document.getElementById('carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.getElementById('next-btn');
    const prevButton = document.getElementById('prev-btn');
    const indicators = document.querySelectorAll('.indicator');

    let currentSlideIndex = 0;
    let slideWidth = slides[0].getBoundingClientRect().width;

    // Auto-resize handling
    window.addEventListener('resize', () => {
        slideWidth = slides[0].getBoundingClientRect().width;
        updateSlidePosition();
    });

    function updateSlidePosition() {
        track.style.transform = `translateX(-${currentSlideIndex * slideWidth}px)`;
        
        // Update active slide class
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlideIndex);
        });

        // Update indicators
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentSlideIndex);
        });
    }

    function moveToSlide(targetIndex) {
        currentSlideIndex = targetIndex;
        updateSlidePosition();
    }

    function nextSlide() {
        const nextIndex = currentSlideIndex === slides.length - 1 ? 0 : currentSlideIndex + 1;
        moveToSlide(nextIndex);
    }

    function prevSlide() {
        const prevIndex = currentSlideIndex === 0 ? slides.length - 1 : currentSlideIndex - 1;
        moveToSlide(prevIndex);
    }

    // Event listeners
    if (nextButton) {
        nextButton.addEventListener('click', nextSlide);
    }
    if (prevButton) {
        prevButton.addEventListener('click', prevSlide);
    }

    // Indicator event listeners
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            moveToSlide(index);
        });
    });

    // Auto-play carousel
    let autoPlayInterval = setInterval(nextSlide, 4000);

    // Pause auto-play on hover
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });

        carouselContainer.addEventListener('mouseleave', () => {
            autoPlayInterval = setInterval(nextSlide, 4000);
        });
    }

    // Touch/swipe support for mobile
    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    track.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        clearInterval(autoPlayInterval);
    });

    track.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        currentX = e.touches[0].clientX;
    });

    track.addEventListener('touchend', () => {
        if (!isDragging) return;
        isDragging = false;
        
        const diffX = startX - currentX;
        if (Math.abs(diffX) > 50) { // Minimum swipe distance
            if (diffX > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        
        autoPlayInterval = setInterval(nextSlide, 4000);
    });
}

// ===== API FUNCTIONALITY =====
function initializeAPI() {
    initializeWeatherAPI();
    initializeJokeAPI();
}

function initializeWeatherAPI() {
    const cityInput = document.getElementById('city-input');
    const getWeatherBtn = document.getElementById('get-weather');
    const weatherData = document.getElementById('weather-data');
    const weatherError = document.getElementById('weather-error');
    const cityNameEl = document.getElementById('city-name');
    const temperatureEl = document.getElementById('temperature');
    const descriptionEl = document.getElementById('weather-description');
    const feelsLikeEl = document.getElementById('feels-like');
    const humidityEl = document.getElementById('humidity');
    const weatherIconEl = document.getElementById('weather-icon');

    // Using OpenWeatherMap API (you'll need to replace with your API key)
    // For demo purposes, we'll use mock data
    async function getWeather(city) {
        try {
            // Hide previous results
            weatherData.style.display = 'none';
            weatherError.style.display = 'none';
            getWeatherBtn.textContent = 'Loading...';
            getWeatherBtn.disabled = true;

            // Mock weather data for demo (replace with real API call)
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
            
            const mockWeatherData = {
                name: city,
                main: {
                    temp: Math.round(Math.random() * 30 + 10),
                    feels_like: Math.round(Math.random() * 30 + 10),
                    humidity: Math.round(Math.random() * 40 + 40)
                },
                weather: [
                    {
                        description: ['sunny', 'cloudy', 'rainy', 'partly cloudy'][Math.floor(Math.random() * 4)],
                        icon: '01d'
                    }
                ]
            };

            displayWeatherData(mockWeatherData);
            
        } catch (error) {
            console.error('Weather API error:', error);
            weatherError.style.display = 'block';
        } finally {
            getWeatherBtn.textContent = 'Get Weather';
            getWeatherBtn.disabled = false;
        }
    }

    function displayWeatherData(data) {
        cityNameEl.textContent = data.name;
        temperatureEl.textContent = `${data.main.temp}°C`;
        descriptionEl.textContent = data.weather[0].description;
        feelsLikeEl.textContent = `${data.main.feels_like}°C`;
        humidityEl.textContent = data.main.humidity;
        weatherIconEl.src = `https://openweathermap.org/img/w/${data.weather[0].icon}.png`;
        weatherIconEl.alt = data.weather[0].description;
        
        weatherData.style.display = 'flex';
    }

    // Event listeners
    if (getWeatherBtn) {
        getWeatherBtn.addEventListener('click', () => {
            const city = cityInput.value.trim();
            if (city) {
                getWeather(city);
            }
        });
    }

    if (cityInput) {
        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const city = cityInput.value.trim();
                if (city) {
                    getWeather(city);
                }
            }
        });
    }
}

function initializeJokeAPI() {
    const getJokeBtn = document.getElementById('get-joke');
    const jokeText = document.getElementById('joke-text');

    // Using JokesAPI or similar free API
    async function getJoke() {
        try {
            getJokeBtn.textContent = 'Loading...';
            getJokeBtn.disabled = true;

            // Using a free jokes API
            const response = await fetch('https://official-joke-api.appspot.com/random_joke');
            
            if (!response.ok) {
                throw new Error('Failed to fetch joke');
            }

            const jokeData = await response.json();
            jokeText.textContent = `${jokeData.setup} ${jokeData.punchline}`;
            
        } catch (error) {
            console.error('Joke API error:', error);
            
            // Fallback to local jokes if API fails
            const fallbackJokes = [
                "Why don't scientists trust atoms? Because they make up everything!",
                "Why did the developer go broke? Because he used up all his cache!",
                "Why do programmers prefer dark mode? Because light attracts bugs!",
                "How many programmers does it take to change a light bulb? None, that's a hardware problem!",
                "Why did the CSS file break up with HTML? It had too many class issues!"
            ];
            
            const randomJoke = fallbackJokes[Math.floor(Math.random() * fallbackJokes.length)];
            jokeText.textContent = randomJoke;
        } finally {
            getJokeBtn.textContent = 'Get New Joke';
            getJokeBtn.disabled = false;
        }
    }

    // Event listener
    if (getJokeBtn) {
        getJokeBtn.addEventListener('click', getJoke);
    }
}

// ===== SMOOTH SCROLLING =====
function initializeSmoothScrolling() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== UTILITY FUNCTIONS =====

// Intersection Observer for animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// Loading state management
function showLoading(element, originalText) {
    element.disabled = true;
    element.textContent = 'Loading...';
    return originalText;
}

function hideLoading(element, originalText) {
    element.disabled = false;
    element.textContent = originalText;
}

// Error handling
function handleError(error, fallbackMessage = 'Something went wrong. Please try again.') {
    console.error('Error:', error);
    return fallbackMessage;
}

// Local storage utilities (for persistence if needed)
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.warn('Could not save to localStorage:', error);
    }
}

function getFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.warn('Could not read from localStorage:', error);
        return null;
    }
}

// Performance optimization: Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}