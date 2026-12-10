
/* =========================================
   NIXLORI'S PAGE
   INTEREST DATABASE
========================================= */

const interests = [];

/* DATABASE HELPER */

function addInterest(name, category, subcategory, description, keywords = [], extra = {}) {
    interests.push({
        name,
        category,
        subcategory,
        description,
        keywords,
        ...extra
    });
}


/* =========================================
   FOOD
========================================= */

/* DESSERTS */

addInterest("Leche Flan", "Food", "Desserts",
    "A Filipino custard dessert made with eggs, milk, and caramelized sugar.",
    ["filipino dessert", "custard", "sweet", "caramel", "pudding"]);

addInterest("Ice Cream", "Food", "Desserts",
    "A cold, creamy frozen dessert that comes in many flavors.",
    ["sweet", "frozen dessert", "cold", "snack"]);

addInterest("Chocolate", "Food", "Desserts",
    "A sweet treat made from cocoa and commonly enjoyed as a snack or dessert.",
    ["cocoa", "candy", "sweet", "dessert", "snack"]);

/* MEALS */

addInterest("Chicken Tenders", "Food", "Meals and Snacks",
    "Strips of chicken commonly coated and cooked until crispy.",
    ["chicken", "crispy", "fried food", "snack", "meal"]);

addInterest("Mac and Cheese", "Food", "Meals",
    "A comforting pasta dish made with macaroni and cheese sauce.",
    ["macaroni", "pasta", "cheese", "comfort food"]);

addInterest("Spaghetti", "Food", "Meals",
    "A pasta dish usually served with sauce and other toppings.",
    ["pasta", "noodles", "italian food", "tomato sauce"]);

addInterest("Lasagna", "Food", "Meals",
    "A layered pasta dish made with pasta sheets, sauce, and fillings.",
    ["pasta", "layered pasta", "cheese", "italian food"]);

addInterest("Eggs", "Food", "Meals",
    "A versatile food that can be prepared in many different ways.",
    ["breakfast", "protein", "boiled", "fried", "food"]);

addInterest("Burger", "Food", "Meals and Fast Food",
    "A sandwich commonly made with a patty, bun, and different toppings.",
    ["hamburger", "fast food", "sandwich", "beef"]);

addInterest("Fries", "Food", "Snacks and Fast Food",
    "Potatoes cut into strips and cooked until crispy.",
    ["potato", "french fries", "crispy", "fast food", "snack"]);

/* FRUITS */

addInterest("Pomelo", "Food", "Fruits",
    "A large citrus fruit with a thick rind and mildly sweet, tangy flesh.",
    ["citrus", "fruit", "sweet", "sour"]);

addInterest("Orange", "Food", "Fruits",
    "A citrus fruit known for its juicy segments and refreshing flavor.",
    ["citrus", "fruit", "juice", "vitamin c"]);

addInterest("Mango", "Food", "Fruits",
    "A tropical fruit with sweet, juicy flesh.",
    ["tropical fruit", "sweet", "juice"]);

addInterest("Pineapple", "Food", "Fruits",
    "A tropical fruit with a sweet and tangy flavor.",
    ["tropical fruit", "sweet", "sour", "juice"]);

addInterest("Guava", "Food", "Fruits",
    "A tropical fruit with a fragrant smell and sweet or slightly tart taste.",
    ["tropical fruit", "fruit", "sweet", "tart"]);


/* =========================================
   MUSIC
========================================= */

const musicArtists = [
    "Odetari", "Lumi Athena", "UPSAHL", "Mother Mother",
    "Mattyeux", "Malcolm Todd", "Melanie Martinez", "Nova",
    "Princess Chelsea", "Video Club", "Gwen Stefani", "Sigger",
    "Rio Romeo", "6arelyhuman", "Alan Walker", "Alessia Cara",
    "Ariana Grande", "Avril Lavigne", "Blackbear", "Cade Clair",
    "Camila Cabello", "Caramel Candid", "Cavetown", "Chase Atlantic",
    "Cigarettes After Sex", "Conan Gray", "Doja Cat", "Dove Cameron",
    "Ed Sheeran", "Eve", "Fujii Kaze", "Katy Perry", "Kikuo",
    "Lana Del Rey", "Laufey", "Lil Nas X", "Little Mix", "MARETU",
    "Marshmello", "Maty Noyes", "Michael Jackson", "Mitski",
    "Nafeesisboujee", "Nobita", "Olivia Rodrigo", "Panic! At the Disco",
    "PinkPantheress", "Sabrina Carpenter", "Selena Gomez", "Steve Lacy",
    "Sub Urban", "Taylor Swift", "Temper City", "The Beatles",
    "The Itchyworms", "The Living Tombstone", "The Neighbourhood",
    "TV Girl", "twenty one pilots", "Tyler, The Creator",
    "wave to earth", "Will Stetson", "YOASOBI", "Zack Tabudlo"
];

musicArtists.forEach(artist => {
    addInterest(
        artist,
        "Music",
        "Artists and Bands",
        `${artist} is one of the music artists or groups included in my personal music interests.`,
        ["artist", "music", "singer", "band", "songs", "discography"]
    );
});


/* =========================================
   GAMES
========================================= */

addInterest("Genshin Impact", "Games", "Gacha Games",
    "An open-world action RPG by HoYoverse, featuring elemental combat, exploration, and a large cast of characters.",
    ["genshin", "hoyoverse", "rpg", "open world", "anime game", "tartaglia", "childe"]);

addInterest("Honkai: Star Rail", "Games", "Gacha Games",
    "A space fantasy turn-based RPG by HoYoverse that follows the Trailblazer and the Astral Express.",
    ["hsr", "honkai starrail", "hoyoverse", "turn based", "rpg", "march 7th", "sparkle", "dan heng", "the herta"]);

addInterest("Cookie Run: Kingdom", "Games", "Gacha Games",
    "A fantasy kingdom-building RPG featuring Cookie characters, battles, and story adventures.",
    ["crk", "cookie run", "kingdom", "gacha", "rpg"]);

addInterest("Roblox", "Games", "Sandbox and Online Games",
    "An online platform where players can explore and create experiences made by other users.",
    ["online game", "multiplayer", "sandbox", "user created games"]);

addInterest("Minecraft", "Games", "Sandbox Games",
    "A sandbox game centered on building, exploration, crafting, and survival.",
    ["building", "crafting", "survival", "blocks", "sandbox"]);

addInterest("Danganronpa", "Games", "Visual Novels",
    "A mystery visual novel series involving students, investigations, and class trials.",
    ["mystery", "visual novel", "detective", "anime game", "class trial"]);


/* =========================================
   GAME MUSIC
   PROJECT SEKAI
========================================= */

const projectSekaiSongs = [
    ["Tell Your World", "kz", "VIRTUAL SINGER"],
    ["Roki", "Mikito-P", "Leo/need"],
    ["Teo", "Omoi", "Leo/need"],
    ["Hibana -Reloaded-", "DECO*27", "Leo/need"],
    ["Aoku Kakero!", "Marasy", "Leo/need"],
    ["Time Machine", "40mP", "Leo/need"],
    ["From Y to Y", "ジミーサムP", "Leo/need"],
    ["Happy Synthesizer", "EasyPop", "MORE MORE JUMP!"],
    ["Viva Happy", "Mitchie M", "MORE MORE JUMP!"],
    ["Dreamin Chuchu", "emon(Tes.)", "MORE MORE JUMP!"],
    ["Romeo and Cinderella", "doriko", "MORE MORE JUMP!"],
    ["KING", "Kanaria", "Wonderlands x Showtime"],
    ["Dance Robot Dance", "NayutalieN", "Wonderlands x Showtime"],
    ["Miracle Paint", "OSTER project", "Wonderlands x Showtime"],
    ["Telecaster B-Boy", "Surii", "Wonderlands x Showtime"],
    ["Positive☆Dance Time", "Kinoshita", "Wonderlands x Showtime"],
    ["Charles", "balloon", "25-ji, Nightcord de."],
    ["Bitter Choco Decoration", "syudou", "25-ji, Nightcord de."],
    ["Hitorinbo Envy", "koyori", "25-ji, Nightcord de."],
    ["Venom", "Kairiki Bear", "25-ji, Nightcord de."],
    ["Yoru ni Kakeru", "YOASOBI", "25-ji, Nightcord de."],
    ["ECHO", "Crusher-P", "Vivid BAD SQUAD"],
    ["Just Be Friends", "Dixie Flatline", "Vivid BAD SQUAD"],
    ["Ifuudoudou", "Umetora", "Vivid BAD SQUAD"],
    ["Children Record", "Jin", "Vivid BAD SQUAD"],
    ["Odo", "Ado", "Vivid BAD SQUAD"],
    ["Shanti", "wotaku", "Vivid BAD SQUAD"],
    ["Ghost Rule", "DECO*27", "Leo/need"],
    ["Lost One's Weeping", "Neru", "Leo/need"],
    ["Villain", "Teniwoha", "25-ji, Nightcord de."],
    ["Usseewa", "syudou", "25-ji, Nightcord de."],
    ["Phony", "Tsumiki", "25-ji, Nightcord de."],
    ["Vampire", "DECO*27", "MORE MORE JUMP!"],
    ["Happy Halloween", "Junky", "MORE MORE JUMP!"],
    ["Goodbye Declaration", "Chinozo", "Wonderlands x Showtime"],
    ["Alien Alien", "NayutalieN", "Wonderlands x Showtime"],
    ["Ego Rock", "Surii", "Wonderlands x Showtime"],
    ["Alter Ego", "Misumi", "Vivid BAD SQUAD"],
    ["DAYBREAK FRONTLINE", "Orangestar", "Vivid BAD SQUAD"],
    ["Shanti", "wotaku", "Vivid BAD SQUAD"]
];

projectSekaiSongs.forEach(([song, producer, unit]) => {
    addInterest(
        song,
        "Game Music",
        "Project SEKAI Songs",
        `"${song}" is a song featured in Project SEKAI. Producer: ${producer}. Featured unit: ${unit}.`,
        ["project sekai", "pjsk", "colorful stage", "hatsune miku", "vocaloid", producer, unit, "song"],
        {
            producer,
            unit,
            availability: "Check the linked song catalogue for server release information."
        }
    );
});


/* PROJECT SEKAI ALBUMS */

const projectSekaiAlbums = [
    "Leo/need SEKAI ALBUM Vol.1",
    "MORE MORE JUMP! SEKAI ALBUM Vol.1",
    "Vivid BAD SQUAD SEKAI ALBUM Vol.1",
    "Wonderlands x Showtime SEKAI ALBUM Vol.1",
    "25-ji, Nightcord de. SEKAI ALBUM Vol.1",

    "Leo/need SEKAI ALBUM Vol.2",
    "MORE MORE JUMP! SEKAI ALBUM Vol.2",
    "Vivid BAD SQUAD SEKAI ALBUM Vol.2",
    "Wonderlands x Showtime SEKAI ALBUM Vol.2",
    "25-ji, Nightcord de. SEKAI ALBUM Vol.2",

    "Leo/need SEKAI ALBUM Vol.3",
    "MORE MORE JUMP! SEKAI ALBUM Vol.3",
    "Vivid BAD SQUAD SEKAI ALBUM Vol.3",
    "Wonderlands x Showtime SEKAI ALBUM Vol.3",
    "25-ji, Nightcord de. SEKAI ALBUM Vol.3"
];

projectSekaiAlbums.forEach(album => {
    addInterest(
        album,
        "Game Music",
        "Project SEKAI Albums",
        `${album} is part of the Project SEKAI SEKAI ALBUM collection. Album track listings and regional availability can be checked in the catalogue.`,
        ["project sekai", "pjsk", "album", "sekai album", "music", "hatsune miku"]
    );
});


/* CATALOGUE REFERENCES */

addInterest(
    "Project SEKAI Full Song Catalogue",
    "Game Music",
    "Song Catalogue",
    "A reference for the wider Project SEKAI song list, including songs added to the Japanese and Global servers.",
    ["pjsk songs", "project sekai songs", "all songs", "song list", "japanese server", "global server", "en server"],
    { url: "https://projectsekai.fandom.com/wiki/Song_List" }
);

addInterest(
    "Project SEKAI Album Catalogue",
    "Game Music",
    "Album Catalogue",
    "A reference for Project SEKAI albums, including the SEKAI ALBUM releases.",
    ["pjsk albums", "project sekai albums", "discography", "album list", "sekai album"],
    { url: "https://projectsekai.fandom.com/wiki/Discography" }
);


/* =========================================
   CHARACTERS
========================================= */

/* GENSHIN IMPACT */

addInterest("Tartaglia", "Characters", "Genshin Impact",
    "Also known as Childe, Tartaglia is a male Hydro character from Genshin Impact and the Eleventh of the Fatui Harbingers.",
    ["childe", "ajax", "genshin", "hydro", "fatui", "harbinger", "male", "snezhnaya"]);

addInterest("Hu Tao", "Characters", "Genshin Impact",
    "A female Pyro character from Genshin Impact who serves as the director of the Wangsheng Funeral Parlor.",
    ["genshin", "pyro", "wangsheng funeral parlor", "female"]);

addInterest("Noelle", "Characters", "Genshin Impact",
    "A female Geo character from Genshin Impact who works as a maid of the Knights of Favonius.",
    ["genshin", "geo", "knights of favonius", "maid", "female"]);

addInterest("Diluc", "Characters", "Genshin Impact",
    "A male Pyro character from Genshin Impact and the owner of the Dawn Winery.",
    ["diluc ragnvindr", "genshin", "pyro", "dawn winery", "male"]);

addInterest("Venti", "Characters", "Genshin Impact",
    "A male Anemo character from Genshin Impact who is known as a bard in Mondstadt and is connected to Barbatos.",
    ["genshin", "anemo", "bard", "barbatos", "mondstadt", "male"]);


/* HONKAI: STAR RAIL */

addInterest("March 7th", "Characters", "Honkai: Star Rail",
    "A female member of the Astral Express in Honkai: Star Rail who travels with the Trailblazer and Dan Heng.",
    ["hsr", "honkai star rail", "astral express", "trailblazer", "female"]);

addInterest("Evernight", "Characters", "Honkai: Star Rail",
    "A character from Honkai: Star Rail associated with the story of Amphoreus.",
    ["hsr", "honkai star rail", "amphoreus", "female"]);

addInterest("Sparkle", "Characters", "Honkai: Star Rail",
    "A female character from Honkai: Star Rail and a member of the Masked Fools.",
    ["hsr", "honkai star rail", "masked fools", "elation", "female"]);

addInterest("Sparxie", "Characters", "Honkai: Star Rail",
    "A character from Honkai: Star Rail connected to the game's Masked Fools and entertainment themes.",
    ["hsr", "honkai star rail", "masked fools", "female"]);

addInterest("The Herta", "Characters", "Honkai: Star Rail",
    "The true Herta is a powerful female character from Honkai: Star Rail and an Emanator of Erudition.",
    ["hsr", "honkai star rail", "genius society", "erudition", "female"]);

addInterest("Dan Heng", "Characters", "Honkai: Star Rail",
    "A male member of the Astral Express in Honkai: Star Rail who serves as the train's guard.",
    ["hsr", "honkai star rail", "astral express", "imbibitor lunae", "male"]);


/* OTHER SERIES */

addInterest("Karane Inda", "Characters",
    "The 100 Girlfriends Who Really, Really, Really, Really, Really Love You",
    "A female character from The 100 Girlfriends Who Really, Really, Really, Really, Really Love You, known for her tsundere personality.",
    ["karane", "100 girlfriends", "hyakkano", "anime", "manga", "tsundere", "female"]);

addInterest("Asuka Langley Soryu", "Characters", "Neon Genesis Evangelion",
    "A major female character from Neon Genesis Evangelion who is known for her confident and competitive personality.",
    ["asuka", "evangelion", "nge", "neon genesis", "anime", "female"]);

addInterest("Kana Arima", "Characters", "Oshi no Ko",
    "A female character from Oshi no Ko who is a talented actress and former child performer.",
    ["kana", "oshi no ko", "anime", "manga", "actress", "female"]);


/* =========================================
   HOBBIES
========================================= */

addInterest("Doomscrolling", "Hobbies", "Online Activities",
    "Scrolling through online content and social media for extended periods.",
    ["social media", "internet", "scrolling", "online"]);

addInterest("Singing", "Hobbies", "Music",
    "Enjoying music by singing along or practicing songs.",
    ["music", "voice", "songs", "vocal"]);

addInterest("Dancing", "Hobbies", "Performance",
    "Moving rhythmically to music as a form of expression and entertainment.",
    ["music", "movement", "choreography", "performance"]);

addInterest("Drawing", "Hobbies", "Art",
    "Creating pictures and illustrations using traditional or digital tools.",
    ["art", "illustration", "sketching", "digital art", "creative"]);

addInterest("Editing", "Hobbies", "Digital Creativity",
    "Creating and modifying videos or other digital content.",
    ["video editing", "creative", "digital art", "content creation"]);


/* =========================================
   FAVORITES
========================================= */

/* COLORS */

addInterest("Red", "Favorites", "Colors",
    "One of my favorite colors.", ["color", "favorite color"]);

addInterest("White", "Favorites", "Colors",
    "One of my favorite colors.", ["color", "favorite color"]);

addInterest("Blue", "Favorites", "Colors",
    "One of my favorite colors.", ["color", "favorite color"]);

addInterest("Pink", "Favorites", "Colors",
    "One of my favorite colors.", ["color", "favorite color"]);


/* ACCESSORY COLORS */

addInterest("Silver", "Favorites", "Accessory Colors",
    "A preferred color for accessories.",
    ["accessory", "jewelry", "metallic", "silver color"]);

addInterest("White Gold", "Favorites", "Accessory Colors",
    "A preferred metallic color for accessories.",
    ["accessory", "jewelry", "metallic", "white gold"]);


/* MOVIES */

addInterest("Marvel Movies", "Favorites", "Movies",
    "Marvel superhero films, including movies from the Marvel Cinematic Universe.",
    ["marvel", "mcu", "superhero", "avengers", "iron man", "spider man", "movie"]);

addInterest("A Silent Voice", "Favorites", "Movies",
    "A Japanese animated drama film about communication, friendship, and forgiveness.",
    ["koe no katachi", "anime movie", "animated film", "drama", "japan"]);

addInterest("Cosmic Princess Kaguya!", "Favorites", "Movies",
    "An animated fantasy film inspired by the Japanese folktale The Tale of the Bamboo Cutter.",
    ["princess kaguya", "anime movie", "animated film", "fantasy"]);

addInterest("Tarot", "Favorites", "Horror Movies",
    "A supernatural horror film centered on tarot cards and a group of friends.",
    ["horror", "supernatural", "scary movie", "tarot cards"]);


/* SHOWS */

addInterest("The Amazing World of Gumball", "Favorites", "Animated Shows",
    "An animated comedy series following Gumball Watterson and his unusual family and friends.",
    ["gumball", "cartoon", "animation", "comedy", "cartoon network"]);

addInterest("The Powerpuff Girls", "Favorites", "Animated Shows",
    "An animated series about three young superhero sisters who protect their city.",
    ["powerpuff", "cartoon", "animation", "superheroes"]);

addInterest("LoliRock", "Favorites", "Animated Shows",
    "An animated fantasy series about a girl band whose members are also magical princesses.",
    ["lolirock", "cartoon", "magic", "princess", "music", "animation"]);


/* ANIME AND DONGHUA */

const animeFavorites = [
    {
        name: "Link Click",
        description: "A Chinese animated series about two young men who use photographs to enter the past."
    },
    {
        name: "How Dare You!?",
        description: "A Chinese animated fantasy romance series."
    },
    {
        name: "The Ramparts of Ice",
        description: "A school-life romantic comedy and coming-of-age series."
    },
    {
        name: "Blue Lock",
        description: "A sports anime focused on competitive football and developing the ultimate striker."
    },
    {
        name: "Cells at Work!",
        description: "An educational comedy series that personifies the cells and systems of the human body."
    },
    {
        name: "Charlotte",
        description: "A supernatural coming-of-age anime about teenagers with special abilities."
    },
    {
        name: "Danganronpa",
        description: "A mystery series centered on students, investigations, and class trials."
    },
    {
        name: "Gachiakuta",
        description: "An action fantasy series set in a world shaped by inequality and discarded objects."
    },
    {
        name: "The Disastrous Life of Saiki K.",
        description: "A comedy anime about a psychic student who wants to live an ordinary life."
    },
    {
        name: "The Fragrant Flower Blooms with Dignity",
        description: "A romantic school-life series about students from two contrasting schools."
    }
];

animeFavorites.forEach(show => {
    addInterest(
        show.name,
        "Favorites",
        "Anime and Donghua",
        show.description,
        ["anime", "donghua", "animation", "manga", "series", "show"]
    );
});


/* =========================================
   RANDOM FACTS
========================================= */

addInterest("Intense Focus", "Random Facts", "Personality",
    "I can become deeply focused on something that interests me and put a lot of energy into it.",
    ["focus", "concentration", "lock in", "personality", "energy"]);

addInterest("Needs Time to Recharge", "Random Facts", "Personality",
    "After a very busy or focused period, I sometimes need extra time to rest and recharge.",
    ["rest", "recharge", "tired", "energy", "personality"]);

addInterest("Extrovert but Shy", "Random Facts", "Personality",
    "I'm an extrovert who can still be shy in some situations.",
    ["extrovert", "shy", "social", "personality", "introvert"]);

addInterest("Talkative When Comfortable", "Random Facts", "Personality",
    "I become much more talkative and expressive when I feel comfortable around someone.",
    ["talkative", "social", "comfortable", "personality", "chatty"]);


/* =========================================
   DETAILED CLASSIFICATIONS
   These are searchable but do not create
   additional database entries.
========================================= */

function classify(category, subcategory, names, path, keywords = []) {
    interests.forEach(item => {
        if (
            item.category === category &&
            item.subcategory === subcategory &&
            names.includes(item.name)
        ) {
            item.classification = path;
            item.keywords.push(...keywords);
        }
    });
}


/* FOOD */

classify("Food", "Desserts", ["Leche Flan"],
    ["Food", "Desserts", "Custards", "Filipino Desserts"],
    ["filipino", "custard dessert"]);

classify("Food", "Desserts", ["Ice Cream"],
    ["Food", "Desserts", "Frozen Desserts"],
    ["frozen", "ice cream flavors"]);

classify("Food", "Desserts", ["Chocolate"],
    ["Food", "Desserts", "Confectionery"],
    ["cocoa", "chocolate candy"]);

classify("Food", "Meals and Snacks", ["Chicken Tenders"],
    ["Food", "Meals", "Chicken Dishes", "Fried Food"],
    ["chicken meal", "crispy chicken"]);

classify("Food", "Meals", ["Mac and Cheese", "Spaghetti", "Lasagna"],
    ["Food", "Meals", "Pasta Dishes"],
    ["pasta", "italian cuisine"]);

classify("Food", "Meals", ["Eggs"],
    ["Food", "Meals", "Egg Dishes"],
    ["breakfast food"]);

classify("Food", "Meals and Fast Food", ["Burger"],
    ["Food", "Fast Food", "Sandwiches"],
    ["hamburger"]);

classify("Food", "Snacks and Fast Food", ["Fries"],
    ["Food", "Fast Food", "Potato Snacks"],
    ["potatoes"]);

classify("Food", "Fruits", ["Pomelo", "Orange"],
    ["Food", "Fruits", "Citrus Fruits"],
    ["citrus fruit"]);

classify("Food", "Fruits", ["Mango", "Pineapple", "Guava"],
    ["Food", "Fruits", "Tropical Fruits"],
    ["tropical fruit"]);


/* MUSIC */

classify("Music", "Artists and Bands",
    ["Odetari", "Lumi Athena", "6arelyhuman"],
    ["Music", "Electronic Music", "Electronic Rap"],
    ["edm", "electronic", "club music", "hyperpop"]);

classify("Music", "Artists and Bands",
    ["UPSAHL", "Ariana Grande", "Camila Cabello", "Dove Cameron",
     "Katy Perry", "Selena Gomez", "Sabrina Carpenter",
     "Taylor Swift", "Alessia Cara", "Avril Lavigne",
     "Olivia Rodrigo", "Conan Gray"],
    ["Music", "Pop Music", "Contemporary Pop"],
    ["pop", "pop singer"]);

classify("Music", "Artists and Bands",
    ["Mother Mother", "Mitski", "Cavetown", "Princess Chelsea",
     "Video Club", "TV Girl", "The Neighbourhood", "Malcolm Todd",
     "Steve Lacy"],
    ["Music", "Alternative Music", "Indie Music"],
    ["indie", "alternative", "indie rock", "indie pop"]);

classify("Music", "Artists and Bands",
    ["Chase Atlantic", "Blackbear"],
    ["Music", "R&B", "Alternative R&B"],
    ["rnb", "alternative rnb"]);

classify("Music", "Artists and Bands",
    ["Cigarettes After Sex"],
    ["Music", "Alternative Music", "Dream Pop"],
    ["dream pop", "ambient pop"]);

classify("Music", "Artists and Bands",
    ["Laufey"],
    ["Music", "Jazz", "Jazz Pop"],
    ["jazz", "traditional pop"]);

classify("Music", "Artists and Bands",
    ["Fujii Kaze"],
    ["Music", "Japanese Music", "J-Pop"],
    ["jpop", "japanese pop", "soul", "jazz"]);

classify("Music", "Artists and Bands",
    ["YOASOBI", "Eve"],
    ["Music", "Japanese Music", "J-Pop"],
    ["jpop", "japanese pop"]);

classify("Music", "Artists and Bands",
    ["Nobita", "Zack Tabudlo", "The Itchyworms"],
    ["Music", "Filipino Music", "OPM"],
    ["opm", "filipino music", "original pilipino music"]);

classify("Music", "Artists and Bands",
    ["Kikuo", "MARETU"],
    ["Music", "Vocaloid Music", "Japanese Electronic Music"],
    ["vocaloid", "producer", "hatsune miku"]);

classify("Music", "Artists and Bands",
    ["Alan Walker", "Marshmello"],
    ["Music", "Electronic Music", "EDM"],
    ["edm", "electronic dance music", "dance music"]);

classify("Music", "Artists and Bands",
    ["The Beatles", "Michael Jackson", "Gwen Stefani",
     "Little Mix", "Ed Sheeran", "Lil Nas X", "Doja Cat",
     "PinkPantheress", "Lana Del Rey"],
    ["Music", "Pop Music"],
    ["pop", "popular music"]);

classify("Music", "Artists and Bands",
    ["Panic! At the Disco", "twenty one pilots",
     "The Living Tombstone", "Rio Romeo", "Sub Urban",
     "wave to earth"],
    ["Music", "Alternative Music"],
    ["alternative", "alternative pop", "rock"]);


/* GAMES */

classify("Games", "Gacha Games", ["Genshin Impact"],
    ["Games", "Video Games", "RPG", "Action RPG", "Open World"],
    ["action role playing game", "exploration"]);

classify("Games", "Gacha Games", ["Honkai: Star Rail"],
    ["Games", "Video Games", "RPG", "Turn-Based RPG", "Gacha"],
    ["turn based", "strategy", "space fantasy"]);

classify("Games", "Gacha Games", ["Cookie Run: Kingdom"],
    ["Games", "Video Games", "RPG", "Kingdom Building", "Strategy"],
    ["town building", "kingdom management"]);

classify("Games", "Sandbox and Online Games", ["Roblox"],
    ["Games", "Video Games", "Online Platform", "User-Created Games"],
    ["multiplayer", "online platform", "user generated games"]);

classify("Games", "Sandbox Games", ["Minecraft"],
    ["Games", "Video Games", "Sandbox", "Open World", "Survival"],
    ["creative mode", "survival mode", "building"]);

classify("Games", "Visual Novels", ["Danganronpa"],
    ["Games", "Video Games", "Adventure", "Visual Novels", "Mystery"],
    ["detective", "class trials", "mystery game"]);


/* GAME MUSIC */

interests.forEach(item => {
    if (item.category === "Game Music") {
        item.classification = [
            "Music",
            "Video Game Music",
            "Project SEKAI",
            item.subcategory
        ];

        item.keywords.push(
            "game soundtrack",
            "rhythm game",
            "vocaloid"
        );
    }
});


/* CHARACTERS */

interests.forEach(item => {
    if (item.category === "Characters") {
        item.classification = [
            "Characters",
            item.subcategory,
            "Fictional Characters"
        ];
    }
});

classify("Characters", "Genshin Impact",
    ["Tartaglia", "Hu Tao", "Noelle", "Diluc", "Venti"],
    ["Characters", "Genshin Impact", "Playable Characters"],
    ["genshin character", "playable character"]);

classify("Characters", "Honkai: Star Rail",
    ["March 7th", "Evernight", "Sparkle", "Sparxie", "The Herta", "Dan Heng"],
    ["Characters", "Honkai: Star Rail", "Playable Characters"],
    ["hsr character", "playable character"]);


/* HOBBIES */

classify("Hobbies", "Online Activities", ["Doomscrolling"],
    ["Hobbies", "Digital Activities", "Social Media"],
    ["internet browsing"]);

classify("Hobbies", "Music", ["Singing"],
    ["Hobbies", "Performing Arts", "Music"],
    ["vocal performance"]);

classify("Hobbies", "Performance", ["Dancing"],
    ["Hobbies", "Performing Arts", "Dance"],
    ["choreography"]);

classify("Hobbies", "Art", ["Drawing"],
    ["Hobbies", "Visual Arts", "Illustration"],
    ["sketch", "artwork"]);

classify("Hobbies", "Digital Creativity", ["Editing"],
    ["Hobbies", "Digital Arts", "Video Editing"],
    ["video", "content creation"]);


/* FAVORITES */

interests.forEach(item => {
    if (item.category === "Favorites") {
        item.classification = [
            "Favorites",
            item.subcategory
        ];
    }
});

classify("Favorites", "Movies",
    ["Marvel Movies", "A Silent Voice", "Cosmic Princess Kaguya!"],
    ["Favorites", "Movies", "Films"],
    ["film", "cinema"]);

classify("Favorites", "Horror Movies", ["Tarot"],
    ["Favorites", "Movies", "Horror", "Supernatural Horror"],
    ["scary", "supernatural"]);

classify("Favorites", "Animated Shows",
    ["The Amazing World of Gumball", "The Powerpuff Girls", "LoliRock"],
    ["Favorites", "Television", "Animated Series"],
    ["cartoon", "animation", "animated show"]);

classify("Favorites", "Anime and Donghua",
    ["Link Click", "How Dare You!?"],
    ["Favorites", "Animation", "Donghua"],
    ["chinese animation", "chinese animated series"]);

classify("Favorites", "Anime and Donghua",
    ["The Ramparts of Ice", "Blue Lock", "Cells at Work!",
     "Charlotte", "Gachiakuta",
     "The Disastrous Life of Saiki K.",
     "The Fragrant Flower Blooms with Dignity"],
    ["Favorites", "Animation", "Anime"],
    ["japanese animation", "anime series"]);


/* =========================================
   SEARCH ELEMENTS
========================================= */

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const resultsContainer = document.getElementById("results");
const resultsArea = document.getElementById("resultsArea");
const resultCount = document.getElementById("resultCount");
const suggestionsContainer = document.getElementById("suggestions");
const categoryButtons = document.querySelectorAll(".category");
const clearResultsButton = document.getElementById("clearResults");

let currentCategory = "All";


/* =========================================
   SEARCH ALIASES
========================================= */

const searchAliases = {
    "dessert": ["desserts", "sweet", "sweets", "pudding", "cake"],
    "drink": ["drinks", "beverage", "juice"],
    "fruit": ["fruits", "tropical fruit", "citrus"],
    "meal": ["meals", "food", "dinner", "lunch"],
    "snack": ["snacks", "fast food"],
    "gacha": ["gacha game", "gacha games"],
    "visual novel": ["visual novels", "vn", "mystery game"],
    "sandbox": ["sandbox game", "building game"],
    "anime": ["animation", "japanese animated series"],
    "donghua": ["chinese animation", "chinese animated series"],
    "pjsk": ["project sekai", "colorful stage"],
    "project sekai": ["pjsk", "hatsune miku"],
    "hsr": ["honkai star rail", "honkai: star rail"],
    "genshin": ["genshin impact"],
    "crk": ["cookie run kingdom", "cookie run: kingdom"],
    "marvel": ["marvel movies", "mcu", "superhero"],
    "cartoon": ["animated shows", "animation"],
    "song": ["songs", "music", "track"],
    "album": ["albums", "discography"],

    "video game": ["games", "gaming"],
    "rpg": ["role playing game", "role playing games"],
    "action rpg": ["action role playing game"],
    "turn based": ["turn based rpg", "strategy"],
    "open world": ["exploration", "sandbox"],
    "survival": ["minecraft", "survival game"],
    "strategy": ["strategy game"],
    "vocaloid": ["hatsune miku", "virtual singer"],
    "indie": ["independent music", "alternative"],
    "alternative": ["indie", "alternative music"],
    "jpop": ["japanese pop", "japanese music"],
    "kpop": ["korean pop", "korean music"],
    "opm": ["filipino music", "original pilipino music"],
    "illustration": ["drawing", "visual arts"],
    "custard": ["leche flan", "pudding"],
    "citrus": ["orange", "pomelo"],
    "tropical": ["mango", "pineapple", "guava"],
    "supernatural": ["fantasy", "horror"],
    "romance": ["romantic", "love story"],
    "horror": ["scary", "supernatural horror"],
    "football": ["soccer", "blue lock"],
    "cartoons": ["animated shows", "animation"],
    "japanese": ["japan", "japanese music", "anime"],
    "filipino": ["philippines", "opm", "filipino food"],
    "music": ["artist", "singer", "band", "songs"],
    "games": ["gaming", "video games"],
    "characters": ["fictional characters", "anime characters"],
    "art": ["drawing", "illustration", "visual arts"],
    "pop": ["pop music", "contemporary pop"],
    "electronic": ["edm", "electronic music"],
    "dance": ["dancing", "choreography"],
    "pasta": ["spaghetti", "lasagna", "mac and cheese"]
};


/* =========================================
   TEXT NORMALIZATION
========================================= */

function normalizeText(value) {
    return String(value || "")
        .toLowerCase()
        .replace(/[’']/g, "")
        .replace(/[^a-z0-9\s:!☆-]/g, " ")
        .replace(/[-_]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}


/* =========================================
   SEARCH MATCHING
========================================= */

function getSearchableText(item) {
    return normalizeText([
        item.name,
        item.category,
        item.subcategory,
        item.description,
        ...(item.classification || []),
        ...(item.keywords || []),
        item.producer,
        item.unit
    ].join(" "));
}

function matchesSearch(item, query) {
    if (!query) return true;

    const normalizedQuery = normalizeText(query);
    const searchableText = getSearchableText(item);

    /* Direct phrase match */
    if (searchableText.includes(normalizedQuery)) {
        return true;
    }

    /* Add related terms from aliases */
    const expandedTerms = [];

    Object.entries(searchAliases).forEach(([key, values]) => {
        const normalizedKey = normalizeText(key);

        if (
            normalizedQuery === normalizedKey ||
            normalizedQuery.includes(normalizedKey)
        ) {
            expandedTerms.push(...values);
        }
    });

    const expandedText = normalizeText(expandedTerms.join(" "));

    if (expandedText && searchableText.includes(expandedText)) {
        return true;
    }

    /* Check each word individually */
    const words = normalizedQuery.split(" ");

    return words.every(word => {
        if (searchableText.includes(word)) {
            return true;
        }

        return Object.entries(searchAliases).some(([key, values]) => {
            const normalizedKey = normalizeText(key);

            if (normalizedKey === word || normalizedKey.includes(word)) {
                return values.some(alias =>
                    searchableText.includes(normalizeText(alias))
                );
            }

            return false;
        });
    });
}


/* =========================================
   FILTER RESULTS
========================================= */

function getFilteredResults(query = "") {
    return interests.filter(item => {
        const matchesCategory =
            currentCategory === "All" ||
            item.category === currentCategory;

        return matchesCategory && matchesSearch(item, query);
    });
}


/* =========================================
   DISPLAY RESULTS
========================================= */

function displayResults(items, query = "") {
    if (!resultsContainer || !resultsArea || !resultCount) return;

    resultsContainer.innerHTML = "";
    resultsArea.hidden = false;

    const maxResults = 8;
    let visibleCount = maxResults;

    if (items.length === 0) {
        resultCount.textContent = "0 results found";

        resultsContainer.innerHTML =
            '<p class="no-results">No results found. Try another keyword or category.</p>';

        return;
    }

    function renderResults() {
        resultsContainer.innerHTML = "";

        const visibleItems = items.slice(0, visibleCount);

        resultCount.textContent =
            `Showing ${visibleItems.length} of ${items.length} result(s)`;

        visibleItems.forEach(item => {
            const card = document.createElement("article");
            card.classList.add("result-card");

            const title = document.createElement("h3");
            title.textContent = item.name;

            const path = document.createElement("p");
            path.classList.add("result-path");

            path.textContent = (item.classification || [
                item.category,
                item.subcategory
            ]).join(" › ");

            const description = document.createElement("p");
            description.classList.add("result-description");
            description.textContent = item.description;

            card.appendChild(title);
            card.appendChild(path);
            card.appendChild(description);

            if (item.producer) {
                const producer = document.createElement("p");
                producer.classList.add("result-extra");
                producer.textContent = `Producer: ${item.producer}`;
                card.appendChild(producer);
            }

            if (item.unit) {
                const unit = document.createElement("p");
                unit.classList.add("result-extra");
                unit.textContent = `Featured unit: ${item.unit}`;
                card.appendChild(unit);
            }

            if (item.url) {
                const link = document.createElement("a");
                link.classList.add("result-link");
                link.href = item.url;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.textContent = "Open reference ↗";

                card.appendChild(link);
            }

            resultsContainer.appendChild(card);
        });

        if (visibleCount < items.length) {
            const showMore = document.createElement("button");

            showMore.type = "button";
            showMore.classList.add("show-more-results");
            showMore.textContent = "Show More";

            showMore.addEventListener("click", () => {
                visibleCount += 8;
                renderResults();
            });

            resultsContainer.appendChild(showMore);
        }
    }

    renderResults();
}


/* =========================================
   SEARCH FUNCTION
========================================= */

function searchInterests(term = "", saveHistory = true) {
    const cleanedTerm = term.trim();
    const filtered = getFilteredResults(cleanedTerm);

    displayResults(filtered, cleanedTerm);
    hideSuggestions();

    if (cleanedTerm && saveHistory) {
        saveRecentSearch(cleanedTerm);
    }
}


/* =========================================
   SEARCH BUTTON
========================================= */

if (searchButton && searchInput) {
    searchButton.addEventListener("click", () => {
        searchInterests(searchInput.value);
    });

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            searchInterests(searchInput.value);
        }

        if (event.key === "Escape") {
            hideSuggestions();
        }
    });
}


/* =========================================
   LIVE SEARCH SUGGESTIONS
========================================= */

function hideSuggestions() {
    if (!suggestionsContainer) return;

    suggestionsContainer.hidden = true;
    suggestionsContainer.innerHTML = "";
}

function showSuggestions(query) {
    if (!suggestionsContainer || !query.trim()) {
        hideSuggestions();
        return;
    }

    const matches = getFilteredResults(query).slice(0, 5);

    suggestionsContainer.innerHTML = "";

    if (matches.length === 0) {
        hideSuggestions();
        return;
    }

    matches.forEach(item => {
        const suggestion = document.createElement("button");

        suggestion.type = "button";
        suggestion.classList.add("suggestion-item");
        suggestion.setAttribute("role", "option");

        const name = document.createElement("span");
        name.classList.add("suggestion-name");
        name.textContent = item.name;

        const info = document.createElement("span");
        info.classList.add("suggestion-info");
        info.textContent = `${item.category} • ${item.subcategory}`;

        suggestion.appendChild(name);
        suggestion.appendChild(info);

        suggestion.addEventListener("click", () => {
            searchInput.value = item.name;
            searchInterests(item.name);
        });

        suggestionsContainer.appendChild(suggestion);
    });

    suggestionsContainer.hidden = false;
}

if (searchInput) {
    searchInput.addEventListener("input", () => {
        showSuggestions(searchInput.value);
    });
}


/* HIDE SUGGESTIONS WHEN CLICKING OUTSIDE */

document.addEventListener("click", event => {
    const searchWrapper = document.querySelector(".search-wrapper");

    if (searchWrapper && !searchWrapper.contains(event.target)) {
        hideSuggestions();
    }
});


/* =========================================
   CATEGORY FILTERS
========================================= */

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedCategory = button.dataset.category;

        if (
            currentCategory === selectedCategory &&
            selectedCategory !== "All"
        ) {
            currentCategory = "All";
        } else {
            currentCategory = selectedCategory;
        }

        categoryButtons.forEach(btn => {
            btn.classList.toggle(
                "active",
                btn.dataset.category === currentCategory
            );
        });

        const query = searchInput ? searchInput.value : "";

        if (query.trim() || currentCategory !== "All") {
            searchInterests(query, false);
        } else if (resultsArea) {
            resultsArea.hidden = true;
        }

        hideSuggestions();
    });
});


/* =========================================
   CLEAR RESULTS
========================================= */

if (clearResultsButton) {
    clearResultsButton.addEventListener("click", () => {
        if (searchInput) {
            searchInput.value = "";
        }

        currentCategory = "All";

        categoryButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.category === "All"
            );
        });

        if (resultsArea) {
            resultsArea.hidden = true;
        }

        hideSuggestions();
    });
}


/* =========================================
   RECENT SEARCHES
========================================= */

let recentSearches = [];

try {
    recentSearches = JSON.parse(
        localStorage.getItem("recentSearches")
    ) || [];
} catch {
    recentSearches = [];
}


/* SAVE SEARCH */

function saveRecentSearch(term) {
    const cleanedTerm = term.trim();

    if (!cleanedTerm) return;

    recentSearches = recentSearches.filter(
        item => item.toLowerCase() !== cleanedTerm.toLowerCase()
    );

    recentSearches.unshift(cleanedTerm);
    recentSearches = recentSearches.slice(0, 5);

    try {
        localStorage.setItem(
            "recentSearches",
            JSON.stringify(recentSearches)
        );
    } catch {
        // Search still works if browser storage is unavailable.
    }

    displayRecentSearches();
}


/* DISPLAY SEARCH HISTORY */

function displayRecentSearches() {
    const container = document.getElementById("recentSearches");

    if (!container) return;

    container.innerHTML = "";

    if (recentSearches.length === 0) {
        container.innerHTML =
            '<p class="empty-message">No search history.</p>';

        return;
    }

    recentSearches.forEach(term => {
        const button = document.createElement("button");

        button.classList.add("recent-item");
        button.textContent = term;

        button.addEventListener("click", () => {
            if (searchInput) {
                searchInput.value = term;
            }

            currentCategory = "All";

            categoryButtons.forEach(btn => {
                btn.classList.toggle(
                    "active",
                    btn.dataset.category === "All"
                );
            });

            searchInterests(term, false);
        });

        container.appendChild(button);
    });
}

displayRecentSearches();


/* =========================================
   RANDOM SHOWCASE IMAGES
========================================= */

const showcaseImageFiles = [
    "Showcase1.webp",
    "Showcase2.webp",
    "Showcase3.jpe",
    "Showcase4.jpe"
];

function randomizeShowcase() {
    const image1 = document.getElementById("showcase1");
    const image2 = document.getElementById("showcase2");

    if (!image1 || !image2) return;

    const shuffled = [...showcaseImageFiles];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const imageFolder = window.location.pathname.includes("/pages/")
        ? "../images/"
        : "images/";

    image1.src = imageFolder + shuffled[0];
    image2.src = imageFolder + shuffled[1];

    image1.className = "";
    image2.className = "";
}

randomizeShowcase();


/* =========================================
   HERO SLIDESHOW
========================================= */

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;
let slideTimer = null;

function showSlide(index) {
    if (slides.length === 0 || dots.length === 0) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function startSlideshow() {
    if (slides.length <= 1) return;

    clearInterval(slideTimer);
    slideTimer = setInterval(nextSlide, 5000);
}

dots.forEach(dot => {
    dot.addEventListener("click", () => {
        showSlide(Number(dot.dataset.slide));
        startSlideshow();
    });
});

if (slides.length > 0) {
    showSlide(0);
    startSlideshow();
}

/* =========================================
   RANDOM INTEREST BUTTON
========================================= */

const randomButton = document.getElementById("randomButton");

if (randomButton) {
    randomButton.addEventListener("click", () => {

        // Pick a random interest
        const randomIndex = Math.floor(Math.random() * interests.length);
        const randomInterest = interests[randomIndex];

        // Reset category to All
        currentCategory = "All";

        categoryButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.category === "All"
            );
        });

        // Put the selected interest in the search bar
        if (searchInput) {
            searchInput.value = randomInterest.name;
        }

        // Display the randomly selected interest
        displayResults([randomInterest], randomInterest.name);

        // Hide suggestions
        hideSuggestions();

    });
}

/* =========================================
   DARK MODE TOGGLE
========================================= */

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

// Update button icon
function updateThemeButton() {
    if (themeToggle) {
        const isDark = document.body.classList.contains("dark-mode");

        themeToggle.textContent = isDark ? "☀️" : "🌙";
        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    }
}

updateThemeButton();

// Toggle theme when clicked
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        localStorage.setItem("theme", isDark ? "dark" : "light");

        updateThemeButton();
    });
}