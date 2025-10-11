// Calculate Age
const birthDate = new Date("2009-10-30");
const today = new Date();
let age = today.getFullYear() - birthDate.getFullYear();

const hasHadBirthday =
  today.getMonth() > birthDate.getMonth() ||
  (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

if (!hasHadBirthday) age--;

document.getElementById("age").textContent = age;


// Turn on sound
window.addEventListener('load', () => {
  const music = document.getElementById('My_Sound');

  // Đảm bảo trình duyệt cho phép phát
  const playMusic = () => {
    music.volume = 0.1;
    music.loop = true; // auto loop
    music.muted = false;

    // Một số trình duyệt yêu cầu gọi .play() phải trong sự kiện người dùng
    const playPromise = music.play();
    if (playPromise !== undefined) {
      playPromise.catch(err => {
        console.log('Autoplay bị chặn, chờ người dùng tương tác:', err);
        document.addEventListener('click', () => music.play(), { once: true });
      });
    }
  };

  playMusic();

  // Khi rời tab → dừng
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      music.pause();
    } else {
      music.play();
    }
  });

  // Khi rời hẳn trang → reset
  window.addEventListener('beforeunload', () => {
    music.pause();
    music.currentTime = 0;
  });
}, { once: true });
