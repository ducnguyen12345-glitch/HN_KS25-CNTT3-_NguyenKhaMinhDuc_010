const watchlist =[
    { id: "M001", title: "Inception", director: "Christopher Nolan", genre: "Action", year: 1999, rating: 6.0},
    { id: "M002", title: "Parasite", director: "Bong Joon-ho", genre: "Drama", year: 2000, rating: 7.0},
    { id: "M003", title: "End Game", director: "Nick", genre: "Sci-Fi", year: 2018, rating: 8.0},
    { id: "M004", title: "Mr Bean", director: "JohnWick", genre: "Comedy", year: 2002, rating: 9.0},
    { id: "M005", title: "Ghost", director: "John", genre: "Horror", year: 2000, rating: 4.0},
    { id: "M006", title: "Hunting down criminals", director: "Li Min Hoo", genre: "Thriller", year: 2005, rating: 8.5}
    
];

let choice = -1;
const displayMenu = () => {
    choice = +prompt(`
        ========== Menu ==========
        1. Thêm phim
        2. Xóa phim
        3. Hiển thị danh sách watchlist
        4. Cập nhật thông tin phim
        5. Tìm phim
        6. Lọc phim theo thể loại
        7. Tính điểm trung bình
        8. Sắp xếp watchlist theo năm phát hành
        9. Phân tích mức độ "cổ điển" vs "hiện đại" trong watchlist
        0. Thoát Menu
            
        Chọn chức năng: 
    `);

};

const inputString = (messenger) => {
    let value;
    while (1) {
        value = prompt(messenger);
        value = value.trim();

        if(value === "") {
            alert("Không được để trống!");
        }else{
            return value;
        }
    }
};

//Function Case 1: 
const addMovie = (watchlist) => {
    let id;
    do {
        id = prompt("Nhập Id: ");
        let findId = watchlist.find((movie) => {
            return movie.id === id;
        });
        if(findId){
            alert("ID này đã tồn tại!");
            
        }else{
            break;
        }
    } while (1);

    let title;
    let director;
    do {
        title = prompt("Nhập tên chiến binh: ").trim();
        let findName = watchlist.find((warrior) => {
            return warrior.title.toLowerCase() === total.toLowerCase().trim();
        });

        if(findName) {
            console.log("Phim này đã có trong watchlist");
            
        }else{
            break;
        }
    } while (1);
    director = prompt("Nhập director: ");

    let year;
    do {
        year = Number(prompt("Nhập năm phát hành: "));
        if(attack < 1900 || attack > 2031){
            console.log("Năm phát hành không hợp lệ!");
            
        }else{
            break;
        }
    } while (1);

    let rating;
    do {
        rating = Number(prompt("Nhập chỉ số phòng thủ: "));
        if(rating < 1.0 || rating >10.0){
            console.log("Điểm rating không hợp lệ!");
        }else{
            break;
        }
    } while (1);

    let classGenre;
    do {
        classGenre = prompt("Nhập class: ");
        if (classGenre !== "Action" && classGenre !== "Drama" && classGenre !== "Sci-Fi" && classGenre !== "Comedy" && classGenre !== "Horror" && classGenre !== "Thriller") {
            console.log("Thể loại không hợp lệ. Phải là một trong các giá trị: 'Action', 'Drama', 'Sci-Fi', 'Comedy', 'Horror', 'Thriller'.");
            
        } else {
            break;
        }
    } while (1);

    let newMovie = { id, title, director , rating, genre: classGenre};
    watchlist.push(newMovie);
    console.log(`Đã thêm phim: ${newMovie.title} vào watchlist!`);
    
};  


// Function Case 2: Xóa phim
const deleteMovie = (watchlist) => {
    let movieTitle = inputString("Nhập tên phim muốn xóa: ");
    let index = watchlist.findIndex((movie) => {
        return movie.title.toLowerCase() === movieTitle.toLowerCase().trim();
    });

    if(index === -1) {
        console.log(`Phim ${movieTitle} không có trong watchlist.`);
        return;
    }

    let choiceYesNo = inputString("Xác nhận muốn xóa hay không (yes/no)?")
    if (choiceYesNo.toLowerCase() === "yes") {
        watchlist.splice(index, 1);
        console.log(`Đã xóa phim ${movieTitle} thành công!`);
        
    } else if (choiceYesNo.toLowerCase  === "no") {
        console.log("Đã hủy thao tác xóa.");
        
    }
}

//Function Case 3: Hiển thị danh sách
const displayWatchlist = (watchlist) => {
    watchlist.forEach((movie) => {
        console.log(movie);
        
    });
};

//Function Case 4: Cập nhật thông tin phim
const updateMovie = (watchlist) => {
    let titleMovie;
    let findMovieByTitle;
    
        titleMovie = inputString("Nhập tên phim muốn cập nhật: ");
        findMovieByTitle = watchlist.find((movie) => {
            return movie.title.toLowerCase() === titleMovie.toLowerCase().trim();
        });

        if(!findMovieByTitle){
            console.log(`Phim ${titleMovie} không có trong watchlist!`);
            return;
        }
    
    
    let newRating;
    while (1) {
        newRating = Number(inputString("Nhập rating mới: "));
        if(!isNaN(newRating) && newRating >= 1.0 && newRating <= 10.0){
            break;
        }
        alert("Điểm rating phải là số từ 1.0 đến 10.0");
    }

    let newGenre;
    const classGenre = ["Action", "Drama", "Sci-Fi", "Comedy", "Horror", "Thriller"] ;
    while (1) {
        newGenre = inputString("Nhập thể loại mới: ");
        if (newGenre == "Action" || newGenre == "Drama" || newGenre == "Sci-Fi" || newGenre == "Comedy" || newGenre == "Horror" || newGenre == "Thriller") {
            break;
        } 
        alert("Thể loại không hợp lệ");
    }
    findMovieByTitle.rating = newRating;
    findMovieByTitle.genre = newGenre;

    
    alert(`Đã cập nhật phim: ${titleMovie}` new.Date())
    

};



do {
    displayMenu();

    switch (choice) {
        case 1:// Thêm phim
            addMovie(watchlist);
            break;

        case 2: // Xóa phim theo title
            deleteMovie(watchlist);
            break;

        case 3:
            displayWatchlist(watchlist);
            break;

        case 4:
            updateMovie(watchlist);
            break;

        case 5:
            
            break;

        case 6:
            
            break;

        case 7:
            
            break;

        case 8:
            
            break;

        case 9:
            
            break;

        case 0:
            console.log("Đã thoát chương trình!");
            break;
    
        default:
            console.log("Chức năng không hợp lệ");
            break;
    }
} while (choice !== 0);