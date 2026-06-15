function updateClock() {
    const now = new Date();
    
    // Extract hours, minutes, and seconds
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Add a leading zero if the number is less than 10 
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    // Display the time in the format HH:MM:SS
    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
}

// Run the clock function immediately 
updateClock();

// make the browser run this fuction every second
setInterval(updateClock, 1000);