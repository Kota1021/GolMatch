const mockProfiles = [
    {
        id: 1,
        name: "田中 太郎",
        age: 28,
        location: "東京都",
        skillLevel: "中級",
        handicap: "18",
        favoriteCourse: "富士カントリークラブ",
        bio: "週末ゴルファーです。楽しくラウンドできる方を探しています！",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
        id: 2,
        name: "佐藤 花子",
        age: 32,
        location: "神奈川県",
        skillLevel: "上級",
        handicap: "12",
        favoriteCourse: "鎌倉パブリックゴルフ場",
        bio: "ゴルフ歴10年です。技術向上を目指す仲間と出会えたら嬉しいです。",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
        id: 3,
        name: "山田 健一",
        age: 45,
        location: "千葉県",
        skillLevel: "中級",
        handicap: "20",
        favoriteCourse: "成田ゴルフ倶楽部",
        bio: "ゴルフを通じて新しい友達を作りたいです。初心者の方も大歓迎！",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
        id: 4,
        name: "鈴木 美咲",
        age: 26,
        location: "埼玉県",
        skillLevel: "初級",
        handicap: "28",
        favoriteCourse: "川越グリーンクロス",
        bio: "ゴルフを始めたばかりです。優しく教えてくれる方と一緒にプレイしたいです。",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    {
        id: 5,
        name: "高橋 雄介",
        age: 35,
        location: "東京都",
        skillLevel: "上級",
        handicap: "8",
        favoriteCourse: "東京ゴルフクラブ",
        bio: "競技ゴルフもしています。真剣にゴルフに取り組む方との出会いを求めています。",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    }
];

let currentProfileIndex = 0;
let likedProfiles = [];
let matchedProfiles = [];

function startMatching() {
    document.querySelector('.hero').style.display = 'none';
    document.querySelector('.features').style.display = 'none';
    document.getElementById('matchingArea').style.display = 'block';
    
    showProfile(currentProfileIndex);
}

function showProfile(index) {
    if (index >= mockProfiles.length) {
        showNoMoreProfiles();
        return;
    }
    
    const profile = mockProfiles[index];
    
    document.getElementById('profileImg').src = profile.image;
    document.getElementById('profileName').textContent = profile.name;
    document.getElementById('profileAge').textContent = `${profile.age}歳`;
    document.getElementById('profileLocation').textContent = profile.location;
    document.getElementById('profileSkill').textContent = profile.skillLevel;
    document.getElementById('profileHandicap').textContent = profile.handicap;
    document.getElementById('profileCourse').textContent = profile.favoriteCourse;
    document.getElementById('profileBio').textContent = profile.bio;
    
    const card = document.getElementById('profileCard');
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        card.style.transition = 'all 0.3s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);
}

function likeProfile() {
    const currentProfile = mockProfiles[currentProfileIndex];
    likedProfiles.push(currentProfile);
    
    if (Math.random() > 0.5) {
        matchedProfiles.push(currentProfile);
        showMatchNotification();
    }
    
    nextProfile();
}

function passProfile() {
    nextProfile();
}

function nextProfile() {
    const card = document.getElementById('profileCard');
    card.style.transition = 'all 0.3s ease';
    card.style.transform = 'translateX(-100%)';
    card.style.opacity = '0';
    
    setTimeout(() => {
        currentProfileIndex++;
        card.style.transform = 'translateX(100%)';
        showProfile(currentProfileIndex);
        
        setTimeout(() => {
            card.style.transform = 'translateX(0)';
        }, 50);
    }, 300);
}

function showMatchNotification() {
    document.getElementById('matchNotification').style.display = 'flex';
}

function closeNotification() {
    document.getElementById('matchNotification').style.display = 'none';
}

function showNoMoreProfiles() {
    const matchingArea = document.getElementById('matchingArea');
    matchingArea.innerHTML = `
        <div style="text-align: center; padding: 3rem;">
            <h2 style="color: #2c5530; margin-bottom: 1rem;">お疲れ様でした！</h2>
            <p style="color: #666; margin-bottom: 2rem;">
                すべてのプロフィールをチェックしました。<br>
                ${likedProfiles.length}人にいいねを送り、${matchedProfiles.length}人とマッチしました！
            </p>
            <button class="cta-button" onclick="restartMatching()">
                もう一度マッチングする
            </button>
            <div style="margin-top: 2rem;">
                <h3 style="color: #2c5530; margin-bottom: 1rem;">マッチした相手</h3>
                <div class="matched-profiles" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 1rem;">
                    ${matchedProfiles.map(profile => `
                        <div style="background: white; padding: 1rem; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); text-align: center; min-width: 150px;">
                            <img src="${profile.image}" alt="${profile.name}" style="width: 60px; height: 60px; border-radius: 50%; margin-bottom: 0.5rem;">
                            <p style="font-weight: bold; color: #2c5530;">${profile.name}</p>
                            <p style="font-size: 0.9rem; color: #666;">${profile.age}歳 • ${profile.location}</p>
                            <button style="background: #2c5530; color: white; border: none; padding: 0.5rem 1rem; border-radius: 20px; margin-top: 0.5rem; cursor: pointer; font-size: 0.8rem;" onclick="sendMessage('${profile.name}')">
                                メッセージ送信
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

function restartMatching() {
    currentProfileIndex = 0;
    likedProfiles = [];
    matchedProfiles = [];
    
    document.getElementById('matchingArea').innerHTML = `
        <div class="card-container">
            <div class="profile-card" id="profileCard">
                <div class="profile-image">
                    <img id="profileImg" src="" alt="プロフィール画像">
                </div>
                <div class="profile-info">
                    <h3 id="profileName"></h3>
                    <p class="age-location">
                        <span id="profileAge"></span> • <span id="profileLocation"></span>
                    </p>
                    <div class="golf-info">
                        <div class="skill-level">
                            <span class="label">スキルレベル:</span>
                            <span id="profileSkill" class="skill-badge"></span>
                        </div>
                        <div class="handicap">
                            <span class="label">ハンディキャップ:</span>
                            <span id="profileHandicap"></span>
                        </div>
                        <div class="favorite-course">
                            <span class="label">よく行くコース:</span>
                            <span id="profileCourse"></span>
                        </div>
                    </div>
                    <p class="bio" id="profileBio"></p>
                </div>
            </div>
        </div>
        
        <div class="action-buttons">
            <button class="pass-btn" onclick="passProfile()">👎 パス</button>
            <button class="like-btn" onclick="likeProfile()">👍 いいね</button>
        </div>
    `;
    
    showProfile(currentProfileIndex);
}

function sendMessage(name) {
    alert(`${name}さんにメッセージを送信します！\n\n実際のアプリでは、ここでチャット画面に移動します。`);
}

document.addEventListener('keydown', function(event) {
    if (document.getElementById('matchingArea').style.display === 'block' && currentProfileIndex < mockProfiles.length) {
        if (event.key === 'ArrowLeft') {
            passProfile();
        } else if (event.key === 'ArrowRight') {
            likeProfile();
        }
    }
});

window.addEventListener('load', function() {
    console.log('GolMatch アプリが読み込まれました！');
    console.log('ショートカットキー: ← = パス, → = いいね');
});