var canvas = document.querySelector("#player-container");

fetch("image/.config.json")
    .then(r => r.json())
    .then(cfg => {
        let skeletonFile = cfg.skeleton || "";
        let defaultCharacter = skeletonFile.replace(".skel", "");
        init(defaultCharacter);
    })
    .catch(err => {
        console.error("Failed to read .config.json:", err);
        init("c030_02_00");
    });

function init(defaultCharacter) {
    var defaultAnimation = "idle";
    var onClickAnimation = "action";
    var onNextAnimation = "idle";

    var isClickAnimationPlaying = false;
    var clickCount = 0;
    var clickTimeout;

    var reproductor = new spine41.SpinePlayer("player-container", {
        skelUrl: "image/" + defaultCharacter + ".skel",
        atlasUrl: "image/" + defaultCharacter + ".atlas",
        animation: defaultAnimation,
        showControls: false,
        alpha: true
    });

    addImage();
    setDefaultAppearance();

    function addImage() {
        if (!document.getElementById("nikke-logo")) {
            let logo = document.createElement("img");
            logo.id = "nikke-logo";
            logo.src = "image/logo_nikke.png";
            logo.style.position = "absolute";
            logo.style.top = "50%";
            logo.style.left = "50%";
            logo.style.transform = "translate(-50%, -50%)";
            logo.style.zIndex = "-1";
            logo.style.pointerEvents = "none";
            logo.style.opacity = "1";
            document.body.appendChild(logo);
        }
    }

    function setDefaultAppearance() {
        canvas.style.left = "-3vh";
        canvas.style.top = "-5vh";
        canvas.style.height = "140vh";
    }

    canvas.addEventListener("click", function () {
        if (!isClickAnimationPlaying) {
            clickCount++;
            isClickAnimationPlaying = true;

            if (reproductor.player && reproductor.player.state) {
                reproductor.player.state.clearTracks();
            }

            reproductor.setAnimation(onClickAnimation, false);
            reproductor.addAnimation(onNextAnimation, false);
            reproductor.addAnimation(defaultAnimation, true);

            setTimeout(() => {
                isClickAnimationPlaying = false;
            }, 3000);

            if (clickCount > 3) {
                var animToPlay = defaultAnimation;

                if (reproductor.skeleton && reproductor.skeleton.data) {
                    if (reproductor.skeleton.data.findAnimation("serious")) {
                        animToPlay = "serious";
                    }
                    else if (reproductor.skeleton.data.findAnimation("angry")) {
                        animToPlay = "angry";
                    }
                    else if (reproductor.skeleton.data.findAnimation("sad")) {
                        animToPlay = "sad";
                    }
                }

                reproductor.setAnimation(animToPlay, false);
                reproductor.addAnimation(defaultAnimation, true);
                clickCount = 0;
            }

            clearTimeout(clickTimeout);
            clickTimeout = setTimeout(() => {
                clickCount = 0;
            }, 12000);
        }
    });
}
