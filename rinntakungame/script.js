document.addEventListener('DOMContentLoaded', () => {
    const gameContainer = document.getElementById('game-container');
    const menuButton = document.getElementById('menu-button');
    const closeMenuButton = document.getElementById('close-menu-button');
    const menuPanel = document.getElementById('menu-panel');
    const buttonList = document.getElementById('button-list');
    let mediaRecorder;
    let audioChunks = [];
    let currentButton;

    // 初期ボタンを4つ作成
    const numButtons = 4;
    for (let i = 0; i < numButtons; i++) {
        createButton(i);
    }

    // ボタンを作成する関数
    function createButton(index) {
        // ゲーム画面のボタン
        const button = document.createElement('button');
        button.className = 'talk-button';
        button.classList.add('talk-button-' + (index + 1)); // 色を適用するためのクラスを追加
        button.innerText = 'ボタン' + (index + 1);
        button.dataset.index = index;
        button.addEventListener('click', () => {
            playAudio(button.dataset.audio);
        });
        gameContainer.appendChild(button);

        // メニュー画面のボタン設定項目
        const listItem = document.createElement('li');
        listItem.className = 'menu-item';
        listItem.innerHTML = `
            <span>ボタン${index + 1}</span>
            <button class="record-button" data-index="${index}">録音</button>
        `;
        buttonList.appendChild(listItem);
    }

    // ハンバーガーメニューの開閉
    menuButton.addEventListener('click', () => {
        menuPanel.classList.add('open');
    });

    // メニューを閉じるボタン
    closeMenuButton.addEventListener('click', () => {
        menuPanel.classList.remove('open');
    });

    // 録音ボタンのイベントリスナー
    buttonList.addEventListener('click', (e) => {
        if (e.target.classList.contains('record-button')) {
            const index = e.target.dataset.index;
            currentButton = gameContainer.querySelector(`[data-index="${index}"]`);
            startRecording();
        }
    });

    // 録音を開始
    async function startRecording() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorder = new MediaRecorder(stream);
            mediaRecorder.start();
            audioChunks = [];

            mediaRecorder.ondataavailable = (event) => {
                audioChunks.push(event.data);
            };

            mediaRecorder.onstop = () => {
                const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
                const audioUrl = URL.createObjectURL(audioBlob);
                currentButton.dataset.audio = audioUrl;
                currentButton.innerText = '録音済み';
                alert('録音が完了しました！');
            };

            alert('録音を開始しました。話し終わったらOKを押してください。');
            setTimeout(() => {
                if (mediaRecorder.state === 'recording') {
                    mediaRecorder.stop();
                }
            }, 5000); // 5秒後に自動停止
        } catch (err) {
            console.error('録音に失敗しました:', err);
            alert('マイクの使用許可が必要です。');
        }
    }

    // 音声の再生
    function playAudio(url) {
        if (url) {
            const audio = new Audio(url);
            audio.play();
        } else {
                alert('まだ音声は録音されていません。');
        }
    }
});