let quizzes = [
    {answer: "eat", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjja07PqXGD0UFFx-VCEnk-7PFINdhFiSZQn2LIMJ1CXDdofmEzS14i7xRvHkvnK-j76wcoVtQeqVFFMk8W2Vi4iIyNcOCpQj3GoZ4B8C0y3tRCRTB9o8ErnvTeFlfGHyQvCKyj8DNG4SVav-CHNKbmWBx5S6uhKhGtk402g_qoIX5ZcvQZAS0Y4MJ2vMU/s940/vibe%20%282%29.jpg",
        options: [
            {text: "먹다 (meokda)", value: "eat", sound: "먹다"},
            {text: "마시다 (masida)", value: "drink", sound: "마시다"},
            {text: "자다 (jada)", value: "sleep", sound: "자다"}
        ]
    },
    {answer: "drink", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi6WDuHUtrnMznEx1xsn02aO88_qL9wuXqo5NYaGy-otpWQ4_rXjuvC6cajLZiXiMQ7C_tscC0VUoHr8On1z8z2MYiZ1yO0X8DliatUmzt1H4bYwR5V3sitP1qf7aEiUWTmixbO7UhfctVV42ULxQSIqxeeutPvxmDs43cTUcTp6KYSs4on8RBYj31Xa4w/s940/vibe%20%282%2900.jpg",
        options: [
            {text: "읽다 (ikda)", value: "read", sound: "읽다"},
            {text: "마시다 (masida)", value: "drink", sound: "마시다"},
            {text: "걷다 (geotda)", value: "walk", sound: "걷다"}
        ]
    },
    {answer: "sleep", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhMo2ibXVKE-TH8D1nZ81XWS1UUSbmqwwgoBPkoqwwkrj6layoTDO-nG2MLujpG9Ox4gFgXKib5YzhwNIlx-W20vHkW7Ytm4FNSc6a4Et_C2ivd9OXjIU75FzAjDdiDOzH89JhNWoo9KWbu2LjOXptGW-NAmmmPJJIte7lQxh96rC-AVdQ8YZoCwZWRUhY/s940/vibe%20%282%2911.jpg",
        options: [
            {text: "자다 (jada)", value: "sleep", sound: "자다"},
            {text: "공부하다 (gongbuhada)", value: "study", sound: "공부하다"},
            {text: "운전하다 (unjeonhada)", value: "drive", sound: "운전하다"}
        ]
    },
    {answer: "read", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEguTZpaZW0aqBzTq8kG078b1TpgqJ6XWMHftMPV4Cgw8NMGUQ_YbsArtvOY8dbAZAE93Qet1zgxL_eQjYu_fCNjo8NMIKAQ8onwDRfB2RYy2ZJ6jhUGxfTbQdrjlBRgvghXUAcBXIQIWSUirUVExVE-tk6kER_LuFT1VVOsNPB_f9HN4j71gUpQ9qeZGkw/s940/vibe%20%282%2922.jpg",
        options: [
            {text: "읽다 (ikda)", value: "read", sound: "읽다"},
            {text: "춤추다 (chumchuda)", value: "dance", sound: "춤추다"},
            {text: "가다 (gada)", value: "go", sound: "가다"}
        ]
    },
    {answer: "run", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEieO7_n-P8l3pJ6NsGZtj90XkOGiZku9udt0wDCEWNeCzN1UBXa-XGI8dEjFYw9me6BZ-88_0WcYSeq-x2_Dt4kWuGF1ZmlUM5ZDcVcvzZaQpJzXKnm9WSlmMawR-Gt9vsifXeydXEWmcyDnBxbzGnljRiNwnH22KO69AIReTF0liEOMcFEOYDrxj9FW98/s940/vibe%20%282%2933.jpg",
        options: [
            {text: "달리다 (dallida)", value: "run", sound: "달리다"},
            {text: "오다 (oda)", value: "come", sound: "오다"},
            {text: "앉다 (anda)", value: "sit", sound: "앉다"}
        ]
    },
    {answer: "go", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiCc-dIyiEjbnHk92BTY7V1ZlwEY5MP8x0-hHWWNuEQugYIPMLuDZ8IvlAyZvo0cwTkv9OSdrFdmetlYluSjhgNqNKkYamaXKxxdurTV2aB90N3sMfhyphenhyphenx-VJMUxdDVJkiwAhGhnGbEh7y7GTZYBG4-21uzCOZtROPBBJpAGzKTdrDPe72tOrpsOonrxaNE/s940/vibe%20%282%2944.jpg",
        options: [
            {text: "가다 (gada)", value: "go", sound: "가다"},
            {text: "보다 (boda)", value: "see", sound: "보다"},
            {text: "앉다 (anda)", value: "sit", sound: "앉다"}
        ]
    },
    {answer: "come", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiqWyj5DwA73L6kbnPRSIPsWi8mZeia8jaPanmiZhd59wfzNlHcnPozNXNmq6OrAvhTY-GVfuQn_DvLIagqLQrDIzoXuva0iVrZpLHwJmyLYDDMtAorTbbxP9sSmMWtFZXn_vwNlodEln30vQxBC4in62CMAid7qowZHk244qLiT7QzmBOHQdhQEOnnr6U/s940/vibe%20%282%2955.jpg",
        options: [
            {text: "오다 (oda)", value: "come", sound: "오다"},
            {text: "자다 (jada)", value: "sleep", "sound": "자다"},
            {text: "서다 (seoda)", value: "stand", sound: "서다"}
        ]
    },
    {answer: "study", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgZEYCFQjgClYZuPDjVcaT2JpPrxYMMB56seGLnj1kttqxvHBDdmk1b99L4PfbzB5Lm1Pt9azfGLFQQveNtB9SLPQp5dI_-quhjrqOA1DN_Z_o5LIVbjTZfq8RrkYyJzCcSW97Vhc0XBHJ80HF1kV5YvEh8bYtjflkuOO3Z13j4gNw8TVkQz87SCxTJHkU/s940/vibe%20%282%2966.jpg",
        options: [
            {text: "공부하다 (gongbuhada)", value: "study", sound: "공부하다"},
            {text: "만나다 (mannada)", value: "meet", sound: "만나다"},
            {text: "놀다 (nolda)", value: "play", sound: "놀다"}
        ]
    },
    {answer: "meet", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj_V_Q7vwsDluvsVmb4mb007vZEh06-0bWY0AYzXMJqISOFJfaYglkDH47sDKrtVJiiCPUFr7cGtokeZWNDvOMAk0gVRsNGE2wfi1-nPDfl_ee0-BKs8X3GSXy_azXC3WK6I5MNoFzLPprQH8kk5z5XwCs5z6Id6c2A6MUWIRunA_xBcSi2W4flOIm0goM/s940/vibe%20%283%2988.jpg",
        options: [
            {text: "만나다 (mannada)", value: "meet", sound: "만나다"},
            {text: "일하다 (ilhada)", value: "work", sound: "일하다"},
            {text: "쓰다 (sseuda)", value: "write", sound: "쓰다"}
        ]
    },
    {answer: "write", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi7fGCypJhyJdIo3g8LT0MKFEI2-h504YZbMKlEMc20XIRmxQwVTQQssp_vhlwbDQeYSrIkzVzEmyV6ZQwAVpUBtXBc2TvcpOJ0ZyPDO5qCSMYw-4uMmowntUhTkUvtOdjpOyJXJ5fF33VjKeEjMMZv41arSFkZlwDYPp3qfeoYif59JACXruunk9C5P4k/s940/vibe%20%282%2977.jpg",
        options: [
            {text: "쓰다 (sseuda)", value: "write", sound: "쓰다"},
            {text: "읽다 (ikda)", value: "read", sound: "읽다"},
            {text: "웃다 (utda)", value: "smile", sound: "웃다"}
        ]
    },
    {answer: "smile", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjCl2sShKIQDPwklAaZ087e6PRSXONYtON5d_KcuXWNWNoslt4qFiDsu9WBLKAjUPQTCqmIDiagIOspwaBMhS9ZUIbtZsXU_PjVIiCY5oEW702NNDb4Er36Nd5PuPYwpJSp6yftNTYz-2w1uJOLnTAMVMp7wXDqbGbVoR6fiqmvIFd5zyIU9IOprABkLRM/s940/vibe%20%283%29.jpg",
        options: [
            {text: "웃다 (utda)", value: "smile", sound: "웃다"},
            {text: "울다 (ulda)", value: "cry", sound: "울다"},
            {text: "뛰다 (ttwida)", value: "jump", sound: "뛰다"}
        ]
    },
    {answer: "cry", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjrr8dIXyL6ptEStkOtL1CSt0pvU986YgRHh-o1Zb_2SbNqFw0AQ9X1AGoMpBXdzZDLfySFgjJ89wc4q6wHpwFFlgKaI2QUSmcCjZRmLzRFHGrzpwYCpU6Wy-vqzFbGG9SK1SOJRJaJ9tKc329ugixCDTKxvAT-lApKAABQWx_D6IYCAnbwnG-f-FgsaYw/s940/vibe%20%283%2900.jpg",
        options: [
            {text: "울다 (ulda)", value: "cry", sound: "울다"},
            {text: "웃다 (utda)", value: "smile", sound: "웃다"},
            {text: "노래하다 (noraehada)", value: "sing", sound: "노래하다"}
        ]
    },
    {answer: "sing", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjseZWFSmCEwMHGjc7Z_umoAezSl8IcVZ0gRLeppjSyIJfq8oo30EkZxL07ZGf9kvUM3jPmxdQFolbdETKQzUAo-HWPpr222tlwJ_JvMnmVb6gf5JRWXtgLJKvdyag9XcN6JpoeOY2iuisZTE78gSW-VKAjdjHF_qXGxchKDoKm0YV57162MQB0zXUjskE/s940/vibe%20%283%2977.jpg",
        options: [
            {text: "노래하다 (noraehada)", value: "sing", sound: "노래하다"},
            {text: "춤추다 (chumchuda)", value: "dance", sound: "춤추다"},
            {text: "걷다 (geotda)", value: "walk", sound: "걷다"}
        ]
    },
    {answer: "dance", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhntx-S0QfcILENimG-bhUfuDxB2SBh4kwtgfhJrGjzmTYFtZvFZ0ZnPY7p3A_TgrFiBRxKjRx1noLKqKZyWUhICNtRvnsPJTeIOiTf6DJliELCgaBPRPFBz204_1U5znqCL66i2kejGeqohgs_RsDTpCnH1hlWD4nMUfifrrribNQALHygWzExt4WbDrw/s940/vibe%20%283%2911.jpg",
        options: [
            {text: "춤추다 (chumchuda)", value: "dance", sound: "춤추다"},
            {text: "노래하다 (noraehada)", value: "sing", sound: "노래하다"},
            {text: "달리다 (dallida)", value: "run", sound: "달리다"}
        ]
    },
    {answer: "walk", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiw9R_-MonYxtmy-8stLslF-1FB9-y24PrC2VUw9n48It0F8iBJHjDq7cc1IMKBQkQfGS36KGd-t1YFzb6yoqqAgGffsu1GMeggjBHo3v0p0h3EQ9CfyUIQWEmKJt9GGoKmfhfm1Hh1t6q3k5F9P3FU_hWz4SOEpVZB0BJW8hRd09c129RUQA4Jz32bPUA/s940/vibe%20%283%2922.jpg",
        options: [
            {text: "걷다 (geotda)", value: "walk", sound: "걷다"},
            {text: "앉다 (anda)", value: "sit", sound: "앉다"},
            {text: "타다 (tada)", value: "ride", sound: "타다"}
        ]
    },
    {answer: "sit", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgzO9THUpXt-mEWbytoP1ejtbIPpf_oofcx_3QUYk0yxZNOZoYrO6fFbEju2C6Fd1-t-Hpk2QsdOeqqFM5bI5svcyKJFcAz_sZvofT9F4EFp1xkA0-JwFgbJ2hwHM3hNY0tZfPviFJDNe3-oki59_hZ2xd-xiK7xMqb57B4LRl3IYvZ8UnDLiFHiQIJINU/s940/vibe%20%283%2933.jpg",
        options: [
            {text: "앉다 (anda)", value: "sit", sound: "앉다"},
            {text: "서다 (seoda)", value: "stand", sound: "서다"},
            {text: "가다 (gada)", value: "go", sound: "가다"}
        ]
    },
    {answer: "stand", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjxgC6vazruG-QSNI9bOpBGDzOyAICi3HPZVehKHPbgaP2qw-PSdlvNNYXQ0PrtCpVS4r8J7fuSpJXLLzoGCedaB5zQzWVJePVabNd3_ZRZ6s-4tsoWLTHzbKpN8fd5oJBgww2gcLyug4IsnXxybC3XRgGwkOw6Xqh0I1yXQigLtCF9ETbDaQ3DopxWPeI/s940/vibe%20%283%2944.jpg",
        options: [
            {text: "서다 (seoda)", value: "stand", sound: "서다"},
            {text: "앉다 (anda)", value: "sit", sound: "앉다"},
            {text: "웃다 (utda)", value: "smile", sound: "웃다"}
        ]
    },
    {answer: "drive", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgRwhigN6p5bfqQVJjQXp7xYeXSu3qNztyhR9aonbqLKfkANSbFK9PbS3ErgTVlV4QPhRLres7wf1I55p1NJpsBHykoq2Vv5L2wxvNMxiDUu2VLL6xrkUHd6iM-64-aewkk0qatQtm4WoIDwwzeFQEo4u5l8qJBI-gm4eF9ZvYE2AbKgrfzmDmATwnM7o8/s940/vibe%20%283%2955.jpg",
        options: [
            {text: "운전하다 (unjeonhada)", value: "drive", sound: "운전하다"},
            {text: "걷다 (geotda)", value: "walk", sound: "걷다"},
            {text: "자다 (jada)", value: "sleep", sound: "자다"}
        ]
    },
    {answer: "play", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjYKjMyWbKBZvR1E85LzpOvZoJjjRGrQEuDNceckoT9nUwVH-ejpQ2vBOjDDZjAd6AyTuvGY1EEKDPtciqTDsNmUiprqQltUX054GLdaePoCuO7VQD_jZG9xVQR80gUN5Ln9LX0KFlEMVs8LHIsdlAPgIz75u4RQrwHi-JittqsZIS18ePIOkGeUIkeloQ/s940/vibe%20%283%2966.jpg",
        options: [
            {text: "놀다 (nolda)", value: "play", sound: "놀다"},
            {text: "공부하다 (gongbuhada)", value: "study", sound: "공부하다"},
            {text: "읽다 (ikda)", value: "read", sound: "읽다"}
        ]
    }
];

let currentQuiz = 0;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

quizzes = shuffle(quizzes);

function loadQuiz() {
    const quiz = quizzes[currentQuiz];
    document.getElementById("quiz-img").src = quiz.image;
    document.getElementById("options").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("nextBtn").style.display = "none";

    let shuffledOptions = shuffle([...quiz.options]);
    shuffledOptions.forEach(opt => {
        let row = document.createElement("div");
        row.classList.add("option-row");

        let answerBtn = document.createElement("button");
        answerBtn.classList.add("answer-btn");
        answerBtn.innerText = opt.text;
        answerBtn.onclick = () => checkAnswer(opt.value, opt.text);

        let soundBtn = document.createElement("button");
        soundBtn.classList.add("sound-btn");
        soundBtn.innerText = "🔊";
        
        soundBtn.onclick = () => playSound(opt.sound);

        row.appendChild(answerBtn);
        row.appendChild(soundBtn);
        document.getElementById("options").appendChild(row);
    });
}

function checkAnswer(selected, displayText) {
    const quiz = quizzes[currentQuiz];
    let result = document.getElementById("result");

    if(selected === quiz.answer) {
        result.innerHTML = "✅ Correct! " + displayText;
        result.style.color = "green";
        document.getElementById("nextBtn").style.display = "block";
    } else {
        result.innerHTML = "❌ Wrong! Try again.";
        result.style.color = "red";
    }
}

function nextQuiz() {
    currentQuiz++;
    if(currentQuiz < quizzes.length) {
        loadQuiz();
    } else {
        document.getElementById("quiz-img").style.display = "none";
        document.getElementById("options").innerHTML = "";
        document.getElementById("result").innerHTML = "🎉 You solved all the questions!";
        document.getElementById("nextBtn").style.display = "none";
    }
}

function playSound(text) {
    let utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ko-KR"; 
    speechSynthesis.speak(utterance);
}

loadQuiz();