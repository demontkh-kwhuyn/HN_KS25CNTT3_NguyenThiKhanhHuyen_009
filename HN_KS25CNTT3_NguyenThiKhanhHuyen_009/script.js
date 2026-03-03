let playlist = [
    { id: "S001", title: "Ước anh mang nhiều nỗi buồn", artist: "Hương Tràm", genre: "Ballad", duration: 245},
    { id: "S002", title: "Tội cho em", artist: "Hà Nhi", genre: "Ballad", duration: 345 },
    { id: "S003", title: "Tetvoven", artist: "Andree & Wxrdie", genre: "Rap", duration: 412 },
    { id: "S004", title: "Love Story", artist: "Taylor Swift", genre: "Pop", duration: 337},
    { id: "S005", title: "Thiên lý ơi", artist: "J97", genre: "Pop", duration: 421}
];
const validGenres = [`Pop`, `Rap`, `Ballad`, `Rock`, `Electronic`];
let choice;

do {
    choice = +prompt(`
         1. Thêm bài hát
         2. Xóa bài hát
         3. Hiển thị danh sách playlist
         4. Cập nhật thông tin bài hát
         5. Tìm bài hát
         6. Lọc theo thể loại
         7. Tính thời lượng playlist
         8. Sắp xếp playlist theo thời lượng
         9. Xác định trend nhạc 
         0. Thoát `
    );

    switch (choice) {
        case 1:
            const id = prompt("Nhập ID (ví dụ: S006):");
            const titleAdd = prompt("Nhập tên Bài Hát:");
            const artistAdd = prompt("Nhập tên ca sĩ:");
            const genreAdd = prompt("Nhập thể loại (Pop, Rap, Ballad...):");
            const durationAdd = +prompt("Nhập thời lượng (giây):");

            if (playlist.some(w => w.id === id)) {
                console.log("Lỗi: ID đã tồn tại!");
            } else if (playlist.some(w => w.title.toLowerCase() === titleAdd.toLowerCase())) {
                console.log("Bài hát này đã có trong playlist.");
            } else if (!validGenres.includes(genreAdd)) {
                console.log("Thể loại không hợp lệ.");
            } else if (isNaN(durationAdd) || durationAdd <= 0) {
                console.log("Thời lượng không hợp lệ.");
            } else {
                playlist.push({ id, title: titleAdd, artist: artistAdd, genre: genreAdd, duration: durationAdd });
                console.log(`Đã thêm bài hát: ${titleAdd} vào playlist!`);
            }
            break;

        case 2:
            const titleDel = prompt("Nhập tên bài hát cần xóa:");
            const indexDel = playlist.findIndex(w => w.title.toLowerCase() === titleDel.toLowerCase());
            if (indexDel !== -1) {
                if (confirm(`Xác nhận xóa ${titleDel}?`)) {
                    playlist.splice(indexDel, 1);
                    console.log(`Đã xóa bài hát ${titleDel} thành công!`);
                }
            } else {
                console.log(`Không tìm thấy bài hát.`);
            }
            break;

        case 3:
            console.log("--- DANH SÁCH PLAYLIST ---");
            playlist.forEach((w, i) => {
                console.log(`${i + 1}. [${w.id}] ${w.title} - ${w.artist} (${w.genre}) : ${w.duration}s`);
            });
            break;

        case 4: 
            const titleUp = prompt("Nhập tên bài hát cần cập nhật:");
            const song = playlist.find(s => s.title.toLowerCase() === titleUp.toLowerCase());
            if (song) {
                song.artist = prompt("Nhập nghệ sĩ mới:", song.artist);
                song.duration = +prompt("Nhập thời lượng mới:", song.duration);
                console.log("Cập nhật thành công!");
            } else {
                console.log("Không tìm thấy bài hát!");
            }
            break;

        case 5: 
            const keyword = prompt("Nhập tên bài hát hoặc ca sĩ:").toLowerCase();
            const results = playlist.filter(w => w.title.toLowerCase().includes(keyword) || w.artist.toLowerCase().includes(keyword));
            results.length > 0 ? results.forEach(w => console.log(`${w.title} - ${w.artist}`)) : console.log("Không thấy!");
            break;

        case 6: 
            const genreFind = prompt("Nhập thể loại cần lọc:");
            const filtered = playlist.filter(s => s.genre.toLowerCase() === genreFind.toLowerCase());
            filtered.forEach(s => console.log(`- ${s.title} (${s.artist})`));
            break;

        case 7: 
            const totalTime = playlist.reduce((total, s) => total + s.duration, 0);
            console.log(`Tổng thời lượng playlist: ${totalTime} giây (~${(totalTime / 60).toFixed(1)} phút)`);
            break;

        case 8:
            break;

        case 9: 
           
            break;

        case 0:
            alert("Thoát thành công!");
            break;

        default:
            alert("Lựa chọn không hợp lệ!");
            break;
    }
} while (choice !== 0); 