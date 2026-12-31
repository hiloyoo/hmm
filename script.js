
const surpriseBtn = document.getElementById("surpriseBtn");

surpriseBtn.addEventListener("click", function() {
    
document.querySelector(".birthday-container").innerHTML = `
    <p class="small-heading">A LITTLE SURPRISE FOR YOU</p>

    <h1>Happy Birthday! ♡</h1>

    <div class="birthday-message">
        Happy Birthday, my sweetest sister! ❤️🎂
        You're not just my sister, you're my special person.
        We share a bond beyond words, full of love,
        laughter, and beautiful memories.

        May Allah always keep you happy and bless you
        with everything your heart wishes for.

        I hope you get married soon to someone who loves
        you endlessly and gives you a beautiful life full
        of love, happiness, and peace.

        You deserve all the happiness in the world.
        Love you always! 🫂❤️
    </div>

        <div class="photo-gallery">
            <img src="images/photo1.jpg" alt="Memory 1">
            <img src="images/photo2.jpg" alt="Memory 2">
            <img src="images/photo3.jpg" alt="Memory 3">
            <img src="images/photo4.jpg" alt="Memory 4">
            <img src="images/photo5.jpg" alt="Memory 5">
        </div>

        <p class="subtitle">Beautiful memories, forever 💙</p>
    `;
});

