const storyData = {
    pigs: {
        title: "三隻小豬",
        scenes: [
            {
                image: "images/pigs_1.png",
                text: "從前有三隻小豬，他們要蓋自己的房子。",
                zhuyin: ["ㄘㄨㄥˊ","ㄑㄧㄢˊ","ㄧㄡˇ","ㄙㄢ","ㄓ","ㄒㄧㄠˇ","ㄓㄨ","，","ㄊㄚ","ㄇㄣ˙","ㄧㄠˋ","ㄍㄞˋ","ㄗˋ","ㄐㄧˇ","ㄉㄜ˙","ㄈㄤˊ","ㄗ˙","。"]
            },
            {
                image: "images/pigs_2_new.png",
                text: "豬大哥很懶惰，用稻草蓋了茅草屋。",
                zhuyin: ["ㄓㄨ", "ㄉㄚˋ", "ㄍㄜ", "ㄏㄣˇ", "ㄌㄢˇ", "ㄉㄨㄛˋ", "，", "ㄩㄥˋ", "ㄉㄠˋ", "ㄘㄠˇ", "ㄍㄞˋ", "ㄌㄜ˙", "ㄇㄠˊ", "ㄘㄠˇ", "ㄨ", "。"]
            },
            {
                image: "images/pigs_3_new.png",
                text: "豬二哥有點懶，用木頭蓋了小木屋。",
                zhuyin: ["ㄓㄨ", "ㄦˋ", "ㄍㄜ", "ㄧㄡˇ", "ㄉㄧㄢˇ", "ㄌㄢˇ", "，", "ㄩㄥˋ", "ㄇㄨˋ", "ㄊㄡˊ", "ㄍㄞˋ", "ㄌㄜ˙", "ㄒㄧㄠˇ", "ㄇㄨˋ", "ㄨ", "。"]
            },
            {
                image: "images/pigs_4_new.png",
                text: "豬小弟很勤勞，用磚塊蓋了大磚房。",
                zhuyin: ["ㄓㄨ", "ㄒㄧㄠˇ", "ㄉㄧˋ", "ㄏㄣˇ", "ㄑㄧㄣˊ", "ㄌㄠˊ", "，", "ㄩㄥˋ", "ㄓㄨㄢ", "ㄎㄨㄞˋ", "ㄍㄞˋ", "ㄌㄜ˙", "ㄉㄚˋ", "ㄓㄨㄢ", "ㄈㄤˊ", "。"]
            },
            {
                image: "images/pigs_5_new.png",
                text: "大野狼來了，大力的把茅草屋吹倒了。",
                zhuyin: ["ㄉㄚˋ", "ㄧㄝˇ", "ㄌㄤˊ", "ㄌㄞˊ", "ㄌㄜ˙", "，", "ㄉㄚˋ", "ㄌㄧˋ", "ㄉㄜ˙", "ㄅㄚˇ", "ㄇㄠˊ", "ㄘㄠˇ", "ㄨ", "ㄔㄨㄟ", "ㄉㄠˇ", "ㄌㄜ˙", "。"]
            },
            {
                image: "images/pigs_6_new.png",
                text: "茅草屋倒了，豬大哥趕緊逃到了木屋。",
                zhuyin: ["ㄇㄠˊ", "ㄘㄠˇ", "ㄨ", "ㄉㄠˇ", "ㄌㄜ˙", "，", "ㄓㄨ", "ㄉㄚˋ", "ㄍㄜ", "ㄍㄢˇ", "ㄐㄧㄣˇ", "ㄊㄠˊ", "ㄉㄠˋ", "ㄌㄜ˙", "ㄇㄨˋ", "ㄨ", "。"]
            },
            {
                image: "images/pigs_7_new.png",
                text: "大野狼追上來，也把木屋給吹倒了。",
                zhuyin: ["ㄉㄚˋ", "ㄧㄝˇ", "ㄌㄤˊ", "ㄓㄨㄟ", "ㄕㄤˋ", "ㄌㄞˊ", "，", "ㄧㄝˇ", "ㄅㄚˇ", "ㄇㄨˋ", "ㄨ", "ㄍㄟˇ", "ㄔㄨㄟ", "ㄉㄠˇ", "ㄌㄜ˙", "。"]
            },
            {
                image: "images/pigs_8_new.png",
                text: "兩隻小豬趕緊逃到安全的堅固磚房裡。",
                zhuyin: ["ㄌㄧㄤˇ", "ㄓ", "ㄒㄧㄠˇ", "ㄓㄨ", "ㄍㄢˇ", "ㄐㄧㄣˇ", "ㄊㄠˊ", "ㄉㄠˋ", "ㄢ", "ㄑㄩㄢˊ", "ㄉㄜ˙", "ㄐㄧㄢ", "ㄍㄨˋ", "ㄓㄨㄢ", "ㄈㄤˊ", "ㄌㄧˇ", "。"]
            },
            {
                image: "images/pigs_9_new.png",
                text: "大野狼用盡全力，怎麼也吹不倒磚房。",
                zhuyin: ["ㄉㄚˋ", "ㄧㄝˇ", "ㄌㄤˊ", "ㄩㄥˋ", "ㄐㄧㄣˋ", "ㄑㄩㄢˊ", "ㄌㄧˋ", "，", "ㄗㄣˇ", "ㄇㄜ˙", "ㄧㄝˇ", "ㄔㄨㄟ", "ㄅㄨˋ", "ㄉㄠˇ", "ㄓㄨㄢ", "ㄈㄤˊ", "。"]
            },
            {
                image: "images/pigs_2.png",
                text: "大野狼終於放棄了，三隻小豬得救了。",
                zhuyin: ["ㄉㄚˋ", "ㄧㄝˇ", "ㄌㄤˊ", "ㄓㄨㄥ", "ㄩˊ", "ㄈㄤˋ", "ㄑㄧˋ", "ㄌㄜ˙", "，", "ㄙㄢ", "ㄓ", "ㄒㄧㄠˇ", "ㄓㄨ", "ㄉㄜˊ", "ㄐㄧㄡˋ", "ㄌㄜ˙", "。"]
            },
            {
                image: "",
                text: "做事不能偷懶，要像豬小弟一樣認真努力。蓋好堅固的房子，才能在困難來臨時保護自己和家人。記住，勤勞和努力，才是最棒的寶貝！",
                zhuyin: ["ㄗㄨㄛˋ", "ㄕˋ", "ㄅㄨˋ", "ㄋㄥˊ", "ㄊㄡ", "ㄌㄢˇ", "，", "ㄧㄠˋ", "ㄒㄧㄤˋ", "ㄓㄨ", "ㄒㄧㄠˇ", "ㄉㄧˋ", "ㄧˊ", "ㄧㄤˋ", "ㄖㄣˋ", "ㄓㄣ", "ㄋㄨˇ", "ㄌㄧˋ", "。", "ㄍㄞˋ", "ㄏㄠˇ", "ㄐㄧㄢ", "ㄍㄨˋ", "ㄉㄜ˙", "ㄈㄤˊ", "ㄗ˙", "，", "ㄘㄞˊ", "ㄋㄥˊ", "ㄗㄞˋ", "ㄎㄨㄣˋ", "ㄋㄢˊ", "ㄌㄞˊ", "ㄌㄧㄣˊ", "ㄕˊ", "ㄅㄠˇ", "ㄏㄨˋ", "ㄗˋ", "ㄐㄧˇ", "ㄏㄜˊ", "ㄐㄧㄚ", "ㄖㄣˊ", "。", "ㄐㄧˋ", "ㄓㄨˋ", "，", "ㄑㄧㄣˊ", "ㄌㄠˊ", "ㄏㄜˊ", "ㄋㄨˇ", "ㄌㄧˋ", "，", "ㄘㄞˊ", "ㄕˋ", "ㄗㄨㄟˋ", "ㄅㄤˋ", "ㄉㄜ˙", "ㄅㄠˇ", "ㄅㄟˋ", "！"]
            }
        ]
    },
    tortoise: {
        title: "龜兔賽跑",
        scenes: [
            {
                image: "images/tortoise_1.png",
                text: "烏龜和兔子決定要來舉辦一場賽跑。",
                zhuyin: ["ㄨ","ㄍㄨㄟ","ㄏㄢˋ","ㄊㄨˋ","ㄗ˙","ㄐㄩㄝˊ","ㄉㄧㄥˋ","ㄧㄠˋ","ㄌㄞˊ","ㄐㄩˇ","ㄅㄢˋ","ㄧˋ","ㄔㄤˇ","ㄙㄞˋ","ㄆㄠˇ","。"]
            },
            {
                image: "images/tortoise_2_new.png",
                text: "比賽開始，兔子跑得像風一樣快。",
                zhuyin: ["ㄅㄧˇ", "ㄙㄞˋ", "ㄎㄞ", "ㄕˇ", "，", "ㄊㄨˋ", "ㄗ˙", "ㄆㄠˇ", "ㄉㄜ˙", "ㄒㄧㄤˋ", "ㄈㄥ", "ㄧˊ", "ㄧㄤˋ", "ㄎㄨㄞˋ", "。"]
            },
            {
                image: "images/tortoise_3_new.png",
                text: "兔子跑到了半山腰，得意的回頭看。",
                zhuyin: ["ㄊㄨˋ", "ㄗ˙", "ㄆㄠˇ", "ㄉㄠˋ", "ㄌㄜ˙", "ㄅㄢˋ", "ㄕㄢ", "ㄧㄠ", "，", "ㄉㄜˊ", "ㄧˋ", "ㄉㄜ˙", "ㄏㄨㄟˊ", "ㄊㄡˊ", "ㄎㄢˋ", "。"]
            },
            {
                image: "images/tortoise_4_new.png",
                text: "看到烏龜還在很遠的地方，兔子笑了。",
                zhuyin: ["ㄎㄢˋ", "ㄉㄠˋ", "ㄨ", "ㄍㄨㄟ", "ㄏㄞˊ", "ㄗㄞˋ", "ㄏㄣˇ", "ㄩㄢˇ", "ㄉㄜ˙", "ㄉㄧˋ", "ㄈㄤ", "，", "ㄊㄨˋ", "ㄗ˙", "ㄒㄧㄠˋ", "ㄌㄜ˙", "。"]
            },
            {
                image: "images/tortoise_5_new.png",
                text: "兔子覺得贏定了，決定在樹下睡覺。",
                zhuyin: ["ㄊㄨˋ", "ㄗ˙", "ㄐㄩㄝˊ", "ㄉㄜ˙", "ㄧㄥˊ", "ㄉㄧㄥˋ", "ㄌㄜ˙", "，", "ㄐㄩㄝˊ", "ㄉㄧㄥˋ", "ㄗㄞˋ", "ㄕㄨˋ", "ㄒㄧㄚˋ", "ㄕㄨㄟˋ", "ㄐㄧㄠˋ", "。"]
            },
            {
                image: "images/tortoise_6_new.png",
                text: "烏龜在後面慢慢爬，一點也不放棄。",
                zhuyin: ["ㄨ", "ㄍㄨㄟ", "ㄗㄞˋ", "ㄏㄡˋ", "ㄇㄧㄢˋ", "ㄇㄢˋ", "ㄇㄢˋ", "ㄆㄚˊ", "，", "ㄧˋ", "ㄉㄧㄢˇ", "ㄧㄝˇ", "ㄅㄨˊ", "ㄈㄤˋ", "ㄑㄧˋ", "。"]
            },
            {
                image: "images/tortoise_7_new.png",
                text: "滿頭大汗的烏龜，努力爬過小石頭。",
                zhuyin: ["ㄇㄢˇ", "ㄊㄡˊ", "ㄉㄚˋ", "ㄏㄢˋ", "ㄉㄜ˙", "ㄨ", "ㄍㄨㄟ", "，", "ㄋㄨˇ", "ㄌㄧˋ", "ㄆㄚˊ", "ㄍㄨㄛˋ", "ㄒㄧㄠˇ", "ㄕˊ", "ㄊㄡˊ", "。"]
            },
            {
                image: "images/tortoise_8_new.png",
                text: "烏龜持續往前，超越了睡著的兔子。",
                zhuyin: ["ㄨ", "ㄍㄨㄟ", "ㄔˊ", "ㄒㄩˋ", "ㄨㄤˇ", "ㄑㄧㄢˊ", "，", "ㄔㄠ", "ㄩㄝˋ", "ㄌㄜ˙", "ㄕㄨㄟˋ", "ㄓㄠˊ", "ㄉㄜ˙", "ㄊㄨˋ", "ㄗ˙", "。"]
            },
            {
                image: "images/tortoise_9_new.png",
                text: "烏龜一步一步，走到了終點線前。",
                zhuyin: ["ㄨ", "ㄍㄨㄟ", "ㄧˋ", "ㄅㄨˋ", "ㄧˊ", "ㄅㄨˋ", "，", "ㄗㄡˇ", "ㄉㄠˋ", "ㄌㄜ˙", "ㄓㄨㄥ", "ㄉㄧㄢˇ", "ㄒㄧㄢˋ", "ㄑㄧㄢˊ", "。"]
            },
            {
                image: "images/tortoise_2.png",
                text: "等兔子醒來，烏龜已經贏得了勝利。",
                zhuyin: ["ㄉㄥˇ", "ㄊㄨˋ", "ㄗ˙", "ㄒㄧㄥˇ", "ㄌㄞˊ", "，", "ㄨ", "ㄍㄨㄟ", "ㄧˇ", "ㄐㄧㄥ", "ㄧㄥˊ", "ㄉㄜˊ", "ㄌㄜ˙", "ㄕㄥˋ", "ㄌㄧˋ", "。"]
            },
            {
                image: "",
                text: "驕傲的人容易因為輕敵而失敗。烏龜雖然跑得慢，但牠堅持不放棄，最後贏得了比賽。只要認真努力，持之以恆，就一定能達成目標！",
                zhuyin: ["ㄐㄧㄠ", "ㄠˋ", "ㄉㄜ˙", "ㄖㄣˊ", "ㄖㄨㄥˊ", "ㄧˋ", "ㄧㄣ", "ㄨㄟˋ", "ㄑㄧㄥ", "ㄉㄧˊ", "ㄦˊ", "ㄕ", "ㄅㄞˋ", "。", "ㄨ", "ㄍㄨㄟ", "ㄙㄨㄟ", "ㄖㄢˊ", "ㄆㄠˇ", "ㄉㄜ˙", "ㄇㄢˋ", "，", "ㄉㄢˋ", "ㄊㄚ", "ㄐㄧㄢ", "ㄔˊ", "ㄅㄨˋ", "ㄈㄤˋ", "ㄑㄧˋ", "，", "ㄗㄨㄟˋ", "ㄏㄡˋ", "ㄧㄥˊ", "ㄉㄜˊ", "ㄌㄜ˙", "ㄅㄧˇ", "ㄙㄞˋ", "。", "ㄓˇ", "ㄧㄠˋ", "ㄖㄣˋ", "ㄓㄣ", "ㄋㄨˇ", "ㄌㄧˋ", "，", "ㄔˊ", "ㄓ", "ㄧˇ", "ㄏㄥˊ", "，", "ㄐㄧㄡˋ", "ㄧˊ", "ㄉㄧㄥˋ", "ㄋㄥˊ", "ㄉㄚˊ", "ㄔㄥˊ", "ㄇㄨˋ", "ㄅㄧㄠ", "！"]
            }
        ]
    },
    axes: {
        title: "金斧銀斧",
        scenes: [
            {
                image: "images/axes_2.png",
                text: "從前有一個誠實的樵夫。",
                zhuyin: ["ㄘㄨㄥˊ","ㄑㄧㄢˊ","ㄧㄡˇ","ㄧˊ","ㄍㄜ˙","ㄔㄥˊ","ㄕˊ","ㄉㄜ˙","ㄑㄧㄠˊ","ㄈㄨ","。"]
            },
            {
                image: "images/axes_2.png",
                text: "他不小心把鐵斧頭掉進河裡。",
                zhuyin: ["ㄊㄚ","ㄅㄨˋ","ㄒㄧㄠˇ","ㄒㄧㄣ","ㄅㄚˇ","ㄊㄧㄝˇ","ㄈㄨˇ","ㄊㄡˊ","ㄉㄧㄠˋ","ㄐㄧㄣˋ","ㄏㄜˊ","ㄌㄧˇ","。"]
            },
            {
                image: "images/axes_2.png",
                text: "樵夫坐在河邊傷心的哭了。",
                zhuyin: ["ㄑㄧㄠˊ","ㄈㄨ","ㄗㄨㄛˋ","ㄗㄞˋ","ㄏㄜˊ","ㄅㄧㄢ","ㄕㄤ","ㄒㄧㄣ","ㄉㄜ˙","ㄎㄨ","ㄌㄜ˙","。"]
            },
            {
                image: "images/axes_1.png",
                text: "河神出現，拿起一把金斧頭。",
                zhuyin: ["ㄏㄜˊ","ㄕㄣˊ","ㄔㄨ","ㄒㄧㄢˋ","，","ㄋㄚˊ","ㄑㄧˇ","ㄧˋ","ㄅㄚˇ","ㄐㄧㄣ","ㄈㄨˇ","ㄊㄡˊ","。"]
            },
            {
                image: "images/axes_1.png",
                text: "河神問：「這是你的斧頭嗎？」",
                zhuyin: ["ㄏㄜˊ","ㄕㄣˊ","ㄨㄣˋ","：","「","ㄓㄜˋ","ㄕˋ","ㄋㄧˇ","ㄉㄜ˙","ㄈㄨˇ","ㄊㄡˊ","ㄇㄚ","？","」"]
            },
            {
                image: "images/axes_1.png",
                text: "樵夫搖頭說：「不是，我的是鐵的。」",
                zhuyin: ["ㄑㄧㄠˊ","ㄈㄨ","ㄧㄠˊ","ㄊㄡˊ","ㄕㄨㄛ","：","「","ㄅㄨˊ","ㄕˋ","，","ㄨㄛˇ","ㄉㄜ˙","ㄕˋ","ㄊㄧㄝˇ","ㄉㄜ˙","。","」"]
            },
            {
                image: "images/axes_1.png",
                text: "河神再拿出一把銀斧頭問他。",
                zhuyin: ["ㄏㄜˊ","ㄕㄣˊ","ㄗㄞˋ","ㄋㄚˊ","ㄔㄨ","ㄧˋ","ㄅㄚˇ","ㄧㄣˊ","ㄈㄨˇ","ㄊㄡˊ","ㄨㄣˋ","ㄊㄚ","。"]
            },
            {
                image: "images/axes_1.png",
                text: "樵夫還是搖頭說：「這也不是我的。」",
                zhuyin: ["ㄑㄧㄠˊ","ㄈㄨ","ㄏㄞˊ","ㄕˋ","ㄧㄠˊ","ㄊㄡˊ","ㄕㄨㄛ","：","「","ㄓㄜˋ","ㄧㄝˇ","ㄅㄨˊ","ㄕˋ","ㄨㄛˇ","ㄉㄜ˙","。","」"]
            },
            {
                image: "images/axes_3.png",
                text: "河神最後拿出了鐵斧頭。",
                zhuyin: ["ㄏㄜˊ","ㄕㄣˊ","ㄗㄨㄟˋ","ㄏㄡˋ","ㄋㄚˊ","ㄔㄨ","ㄌㄜ˙","ㄊㄧㄝˇ","ㄈㄨˇ","ㄊㄡˊ","。"]
            },
            {
                image: "images/axes_3.png",
                text: "樵夫高興的說：「這才是我的！」",
                zhuyin: ["ㄑㄧㄠˊ","ㄈㄨ","ㄍㄠ","ㄒㄧㄥˋ","ㄉㄜ˙","ㄕㄨㄛ","：","「","ㄓㄜˋ","ㄘㄞˊ","ㄕˋ","ㄨㄛˇ","ㄉㄜ˙","！","」"]
            },
            {
                image: "images/axes_3.png",
                text: "河神把三把斧頭都送給了樵夫。",
                zhuyin: ["ㄏㄜˊ","ㄕㄣˊ","ㄅㄚˇ","ㄙㄢ","ㄅㄚˇ","ㄈㄨˇ","ㄊㄡˊ","ㄉㄡ","ㄙㄨㄥˋ","ㄍㄟˇ","ㄌㄜ˙","ㄑㄧㄠˊ","ㄈㄨ","。"]
            },
            {
                image: "images/axes_3.png",
                text: "誠實的人會得到好回報！",
                zhuyin: ["ㄔㄥˊ","ㄕˊ","ㄉㄜ˙","ㄖㄣˊ","ㄏㄨㄟˋ","ㄉㄜˊ","ㄉㄠˋ","ㄏㄠˇ","ㄏㄨㄟˊ","ㄅㄠˋ","！"]
            },
            {
                image: "",
                text: "誠實是最重要的品德。樵夫因為誠實，不但找回了鐵斧，還得到了金斧和銀斧。說謊和貪心只會讓我們失去更多，誠實才是最好的選擇！",
                zhuyin: ["ㄔㄥˊ", "ㄕˊ", "ㄕˋ", "ㄗㄨㄟˋ", "ㄓㄨㄥˋ", "ㄧㄠˋ", "ㄉㄜ˙", "ㄆㄧㄣˇ", "ㄉㄜˊ", "。", "ㄑㄧㄠˊ", "ㄈㄨ", "ㄧㄣ", "ㄨㄟˋ", "ㄔㄥˊ", "ㄕˊ", "，", "ㄅㄨˋ", "ㄉㄢˋ", "ㄓㄠˇ", "ㄏㄨㄟˊ", "ㄌㄜ˙", "ㄊㄧㄝˇ", "ㄈㄨˇ", "，", "ㄏㄞˊ", "ㄉㄜˊ", "ㄉㄠˋ", "ㄌㄜ˙", "ㄐㄧㄣ", "ㄈㄨˇ", "ㄏㄜˊ", "ㄧㄣˊ", "ㄈㄨˇ", "。", "ㄕㄨㄛ", "ㄏㄨㄤˇ", "ㄏㄜˊ", "ㄊㄢ", "ㄒㄧㄣ", "ㄓˇ", "ㄏㄨㄟˋ", "ㄖㄤˋ", "ㄨㄛˇ", "ㄇㄣ˙", "ㄕ", "ㄑㄩˋ", "ㄍㄥˋ", "ㄉㄨㄛ", "，", "ㄔㄥˊ", "ㄕˊ", "ㄘㄞˊ", "ㄕˋ", "ㄗㄨㄟˋ", "ㄏㄠˇ", "ㄉㄜ˙", "ㄒㄩㄢˇ", "ㄗㄜˊ", "！"]
            }
        ]
    },
    hen: {
        title: "生金蛋的雞",
        scenes: [
            {
                image: "images/golden_egg_1.png",
                text: "很久以前，有一對農夫夫妻養了一隻特別的雞。",
                zhuyin: ["ㄏㄣˇ", "ㄐㄧㄡˇ", "ㄧˇ", "ㄑㄧㄢˊ", "，", "ㄧㄡˇ", "ㄧˊ", "ㄉㄨㄟˋ", "ㄋㄨㄥˊ", "ㄈㄨ", "ㄈㄨ", "ㄑㄧ", "ㄧㄤˇ", "ㄌㄜ˙", "ㄧˋ", "ㄓ", "ㄊㄜˋ", "ㄅㄧㄝˊ", "ㄉㄜ˙", "ㄐㄧ", "。"]
            },
            {
                image: "images/golden_egg_1.png",
                text: "這隻雞非常漂亮，而且每天都很有精神。",
                zhuyin: ["ㄓㄜˋ", "ㄓ", "ㄐㄧ", "ㄈㄟ", "ㄔㄤˊ", "ㄆㄧㄠˋ", "ㄌㄧㄤˋ", "，", "ㄦˊ", "ㄑㄧㄝˇ", "ㄇㄟˇ", "ㄊㄧㄢ", "ㄉㄡ", "ㄏㄣˇ", "ㄧㄡˇ", "ㄐㄧㄥ", "ㄕㄣˊ", "。"]
            },
            {
                image: "images/golden_egg_1.png",
                text: "有一天，農夫發現這隻雞竟然下了一個金蛋！",
                zhuyin: ["ㄧㄡˇ", "ㄧˋ", "ㄊㄧㄢ", "，", "ㄋㄨㄥˊ", "ㄈㄨ", "ㄈㄚ", "ㄒㄧㄢˋ", "ㄓㄜˋ", "ㄓ", "ㄐㄧ", "ㄐㄧㄥˋ", "ㄖㄢˊ", "ㄒㄧㄚˋ", "ㄌㄜ˙", "ㄧˊ", "ㄍㄜ˙", "ㄐㄧㄣ", "ㄉㄢˋ", "！"]
            },
            {
                image: "images/golden_egg_1.png",
                text: "農夫高興地大叫，趕緊把金蛋拿給妻子看。",
                zhuyin: ["ㄋㄨㄥˊ", "ㄈㄨ", "ㄍㄠ", "ㄒㄧㄥˋ", "ㄉㄜ˙", "ㄉㄚˋ", "ㄐㄧㄠˋ", "，", "ㄍㄢˇ", "ㄐㄧㄣˇ", "ㄅㄚˇ", "ㄐㄧㄣ", "ㄉㄢˋ", "ㄋㄚˊ", "ㄍㄟˇ", "ㄑㄧ", "ㄗ˙", "ㄎㄢˋ", "。"]
            },
            {
                image: "images/golden_egg_1.png",
                text: "從那天起，這隻雞每天都會下一顆閃亮亮的金蛋。",
                zhuyin: ["ㄘㄨㄥˊ", "ㄋㄚˋ", "ㄊㄧㄢ", "ㄑㄧˇ", "，", "ㄓㄜˋ", "ㄓ", "ㄐㄧ", "ㄇㄟˇ", "ㄊㄧㄢ", "ㄉㄡ", "ㄏㄨㄟˋ", "ㄒㄧㄚˋ", "ㄧˋ", "ㄎㄜ", "ㄕㄢˇ", "ㄌㄧㄤˋ", "ㄌㄧㄤˋ", "ㄉㄜ˙", "ㄐㄧㄣ", "ㄉㄢˋ", "。"]
            },
            {
                image: "images/golden_egg_2.png",
                text: "農夫夫妻變得越來越富有，住進了大房子。",
                zhuyin: ["ㄋㄨㄥˊ", "ㄈㄨ", "ㄈㄨ", "ㄑㄧ", "ㄅㄧㄢˋ", "ㄉㄜ˙", "ㄩㄝˋ", "ㄌㄞˊ", "ㄩㄝˋ", "ㄈㄨˋ", "ㄧㄡˇ", "，", "ㄓㄨˋ", "ㄐㄧㄣˋ", "ㄌㄜ˙", "ㄉㄚˋ", "ㄈㄤˊ", "ㄗ˙", "。"]
            },
            {
                image: "images/golden_egg_2.png",
                text: "但是，他們變得越來越貪心，想要更多的金子。",
                zhuyin: ["ㄉㄢˋ", "ㄕˋ", "，", "ㄊㄚ", "ㄇㄣ˙", "ㄅㄧㄢˋ", "ㄉㄜ˙", "ㄩㄝˋ", "ㄌㄞˊ", "ㄩㄝˋ", "ㄊㄢ", "ㄒㄧㄣ", "，", "ㄒㄧㄤˇ", "ㄧㄠˋ", "ㄍㄥˋ", "ㄉㄨㄛ", "ㄉㄜ˙", "ㄐㄧㄣ", "ㄗ˙", "。"]
            },
            {
                image: "images/golden_egg_2.png",
                text: "他們想：「雞肚子裡一定全都是金子！」",
                zhuyin: ["ㄊㄚ", "ㄇㄣ˙", "ㄒㄧㄤˇ", "：", "「", "ㄐㄧ", "ㄉㄨˋ", "ㄗ˙", "ㄌㄧˇ", "ㄧˊ", "ㄉㄧㄥˋ", "ㄑㄩㄢˊ", "ㄉㄡ", "ㄕˋ", "ㄐㄧㄣ", "ㄗ˙", "！", "」"]
            },
            {
                image: "images/golden_egg_3.png",
                text: "農夫決定把雞殺了，把裡面的金子全部拿出來。",
                zhuyin: ["ㄋㄨㄥˊ", "ㄈㄨ", "ㄐㄩㄝˊ", "ㄉㄧㄥˋ", "ㄅㄚˇ", "ㄐㄧ", "ㄕㄚ", "ㄌㄜ˙", "，", "ㄅㄚˇ", "ㄌㄧˇ", "ㄇㄧㄢˋ", "ㄉㄜ˙", "ㄐㄧ", "ㄣ", "ㄗ˙", "ㄑㄩㄢˊ", "ㄅㄨˋ", "ㄋㄚˊ", "ㄔㄨ", "ㄌㄞˊ", "。"]
            },
            {
                image: "images/golden_egg_3.png",
                text: "結果打開一看，雞肚子裡跟普通的雞完全一樣。",
                zhuyin: ["ㄐㄧㄝˊ", "ㄍㄨㄛˇ", "ㄉㄚˇ", "ㄎㄞ", "ㄧˊ", "ㄎㄢˋ", "，", "ㄐㄧ", "ㄉㄨˋ", "ㄗ˙", "ㄌㄧˇ", "ㄍㄣ", "ㄆㄨˇ", "ㄊㄨㄥ", "ㄉㄜ˙", "ㄐㄧ", "ㄨㄢˊ", "ㄑㄩㄢˊ", "ㄧˊ", "ㄧㄤˋ", "。"]
            },
            {
                image: "images/golden_egg_3.png",
                text: "農夫夫妻非常後悔，再也沒有金蛋可以拿了。",
                zhuyin: ["ㄋㄨㄥˊ", "ㄈㄨ", "ㄈㄨ", "ㄑㄧ", "ㄈㄟ", "ㄔㄤˊ", "ㄏㄡˋ", "ㄇㄟˇ", "，", "ㄗㄞˋ", "ㄧㄝˇ", "ㄇㄟˊ", "ㄧㄡˇ", "ㄐㄧㄣ", "ㄉㄢˋ", "ㄎㄜˇ", "ㄧˇ", "ㄋㄚˊ", "ㄌㄜ˙", "。"]
            },
            {
                image: "images/golden_egg_3.png",
                text: "貪心讓他們失去了一切，他們傷心地哭了。",
                zhuyin: ["ㄊㄢ", "ㄒㄧㄣ", "ㄖㄤˋ", "ㄊㄚ", "ㄇㄣ˙", "ㄕ", "ㄑㄩˋ", "ㄌㄜ˙", "ㄧˊ", "ㄑㄧㄝˋ", "，", "ㄊㄚ", "ㄇㄣ˙", "ㄕㄤ", "ㄒㄧㄣ", "ㄉㄜ˙", "ㄎㄨ", "ㄌㄜ˙", "。"]
            },
            {
                image: "",
                text: "貪心往往會讓我們失去已經擁有的一切。農夫夫妻因為不滿足，失去了會生金蛋的雞。我們要學會珍惜和感恩，知足才能常樂！",
                zhuyin: ["ㄊㄢ", "ㄒㄧㄣ", "ㄨㄤˇ", "ㄨㄤˇ", "ㄏㄨㄟˋ", "ㄖㄤˋ", "ㄨㄛˇ", "ㄇㄣ˙", "ㄕ", "ㄑㄩˋ", "ㄧˇ", "ㄐㄧㄥ", "ㄩㄥ", "ㄧㄡˇ", "ㄉㄜ˙", "ㄧˊ", "ㄑㄧㄝˋ", "。", "ㄋㄨㄥˊ", "ㄈㄨ", "ㄈㄨ", "ㄑㄧ", "ㄧㄣ", "ㄨㄟˋ", "ㄅㄨˋ", "ㄇㄢˇ", "ㄗㄨˊ", "，", "ㄕ", "ㄑㄩˋ", "ㄌㄜ˙", "ㄏㄨㄟˋ", "ㄕㄥ", "ㄐㄧㄣ", "ㄉㄢˋ", "ㄉㄜ˙", "ㄐㄧ", "。", "ㄨㄛˇ", "ㄇㄣ˙", "ㄧㄠˋ", "ㄒㄩㄝˊ", "ㄏㄨㄟˋ", "ㄓㄣ", "ㄒㄧ", "ㄏㄜˊ", "ㄍㄢˇ", "ㄣ", "，", "ㄓ", "ㄗㄨˊ", "ㄘㄞˊ", "ㄋㄥˊ", "ㄔㄤˊ", "ㄌㄜˋ", "！"]
            }
        ]
    },
    wolf: {
        title: "狼來了！",
        scenes: [
            {
                image: "images/wolf_new_1.png",
                text: "從前有一個小牧童，他每天都在山上放羊。",
                zhuyin: ["ㄘㄨㄥˊ","ㄑㄧㄢˊ","ㄧㄡˇ","ㄧˊ","ㄍㄜ˙","ㄒㄧㄠˇ","ㄇㄨˋ","ㄊㄨㄥˊ","，","ㄊㄚ","ㄇㄟˇ","ㄊㄧㄢ","ㄉㄡ","ㄗㄞˋ","ㄕㄢ","ㄕㄤˋ","ㄈㄤˋ","ㄧㄤˊ","。"]
            },
            {
                image: "images/wolf_new_1.png",
                text: "日子一天天過去，小牧童覺得放羊的工作非常無聊。",
                zhuyin: ["ㄖˋ","ㄗ˙","ㄧˋ","ㄊㄧㄢ","ㄊㄧㄢ","ㄍㄨㄛˋ","ㄑㄩˋ","，","ㄒㄧㄠˇ","ㄇㄨˋ","ㄊㄨㄥˊ","ㄐㄩㄝˊ","ㄉㄜ˙","ㄈㄤˋ","ㄧㄤˊ","ㄉㄜ˙","ㄍㄨㄥ","ㄗㄨㄛˋ","ㄈㄟ","ㄔㄤˊ","ㄨˊ","ㄌㄧㄠˊ","。"]
            },
            {
                image: "images/wolf_new_1.png",
                text: "於是他想出了一場惡作劇，打算捉弄辛苦工作的農夫們。",
                zhuyin: ["ㄩˊ","ㄕˋ","ㄊㄚ","ㄒㄧㄤˇ","ㄔㄨ","ㄌㄜ˙","ㄧˋ","ㄔㄤˇ","ㄜˋ","ㄗㄨㄛˋ","ㄐㄩˋ","，","ㄉㄚˇ","ㄙㄨㄢˋ","ㄓㄨㄛ","ㄋㄨㄥˋ","ㄒㄧㄣ","ㄎㄨˇ","ㄍㄨㄥ","ㄗㄨㄛˋ","ㄉㄜ˙","ㄋㄨㄥˊ","ㄈㄨ","ㄇㄣ˙","。"]
            },
            {
                image: "images/wolf_new_2.png",
                text: "他對著山下大聲喊叫：「狼來了！狼來了！」",
                zhuyin: ["ㄊㄚ","ㄉㄨㄟˋ","ㄓㄜ˙","ㄕㄢ","ㄒㄧㄚˋ","ㄉㄚˋ","ㄕㄥ","ㄏㄢˇ","ㄐㄧㄠˋ","：","「","ㄌㄤˊ","ㄌㄞˊ","ㄌㄜ˙","！","ㄌㄤˊ","ㄌㄞˊ","ㄌㄜ˙","！","」"]
            },
            {
                image: "images/wolf_new_2.png",
                text: "農夫們聽到喊聲，放下手上的工作，趕緊跑上山來。",
                zhuyin: ["ㄋㄨㄥˊ","ㄈㄨ","ㄇㄣ˙","ㄊㄧㄣ","ㄉㄠˋ","ㄏㄢˇ","ㄕㄥ","，","ㄈㄤˋ","ㄒㄧㄚˋ","ㄕㄡˇ","ㄕㄤˋ","ㄉㄜ˙","ㄍㄨㄥ","ㄗㄨㄛˋ","，","ㄍㄢˇ","ㄐㄧㄣˇ","ㄆㄠˇ","ㄕㄤˋ","ㄕㄢ","ㄌㄞˊ","。"]
            },
            {
                image: "images/wolf_new_2.png",
                text: "沒想到一到山上，卻發現牧童正哈哈大笑看著他們。",
                zhuyin: ["ㄇㄟˊ","ㄒㄧㄤˇ","ㄉㄠˋ","ㄧˊ","ㄉㄠˋ","ㄕㄢ","ㄕㄤˋ","，","ㄑㄩㄝˋ","ㄈㄚ","ㄒㄧㄢˋ","ㄇㄨˋ","ㄊㄨㄥˊ","ㄓㄥˋ","ㄏㄚ","ㄏㄚ","ㄉㄚˋ","ㄒㄧㄠˋ","ㄎㄢˋ","ㄓㄜ˙","ㄊㄚ","ㄇㄣ˙","。"]
            },
            {
                image: "images/wolf_new_2.png",
                text: "牧童得意的說：「哈哈，根本沒有狼，你們被我騙了！」",
                zhuyin: ["ㄇㄨˋ","ㄊㄨㄥˊ","ㄉㄜˊ","ㄧˋ","ㄉㄜ˙","ㄕㄨㄛ","：","「","ㄏㄚ","ㄏㄚ","，","ㄍㄣ","ㄅㄣˇ","ㄇㄟˊ","ㄧㄡˇ","ㄌㄤˊ","，","ㄋㄧˇ","ㄇㄣ˙","ㄅㄟˋ","ㄨㄛˇ","ㄆㄧㄢˋ","ㄌㄜ˙","！","」"]
            },
            {
                image: "images/wolf_new_2.png",
                text: "農夫們非常生氣，覺得牧童不應該開這種惡劣的玩笑。",
                zhuyin: ["ㄋㄨㄥˊ","ㄈㄨ","ㄇㄣ˙","ㄈㄟ","ㄔㄤˊ","ㄕㄥ","ㄑㄧˋ","，","ㄐㄩㄝˊ","ㄉㄜ˙","ㄇㄨˋ","ㄊㄨㄥˊ","ㄅㄨˋ","ㄧㄥ","ㄍㄞ","ㄎㄞ","ㄓㄜˋ","ㄓㄨㄥˇ","ㄜˋ","ㄌㄧㄝˋ","ㄉㄜ˙","ㄨㄢˊ","ㄒㄧㄠˋ","。"]
            },
            {
                image: "images/wolf_new_2.png",
                text: "第二天，牧童又大喊：「狼來了！」，農夫們又被騙了。",
                zhuyin: ["ㄉㄧˋ","ㄦˋ","ㄊㄧㄢ","，","ㄇㄨˋ","ㄊㄨㄥˊ","ㄧㄡˋ","ㄉㄚˋ","ㄏㄢˇ","：","「","ㄌㄤˊ","ㄌㄞˊ","ㄌㄜ˙","！","」","，","ㄋㄨㄥˊ","ㄈㄨ","ㄇㄣ˙","ㄧㄡˋ","ㄅㄟˋ","ㄆㄧㄢˋ","ㄌㄜ˙","。"]
            },
            {
                image: "images/wolf_new_3.png",
                text: "第三天，真的有一隻大野狼出現，開始追趕羊群。",
                zhuyin: ["ㄉㄧˋ","ㄙㄢ","ㄊㄧㄢ","，","ㄓㄣ","ㄉㄜ˙","ㄧㄡˇ","ㄧˊ","ㄓ","ㄉㄚˋ","ㄧㄝˇ","ㄌㄤˊ","ㄔㄨ","ㄒㄧㄢˋ","，","ㄎㄞ","ㄕˇ","ㄓㄨㄟ","ㄍㄢˇ","ㄧㄤˊ","ㄑㄩㄣˊ","。"]
            },
            {
                image: "images/wolf_new_3.png",
                text: "牧童嚇得大叫求救，但農夫們以為他又在說謊而不理會。",
                zhuyin: ["ㄇㄨˋ","ㄊㄨㄥˊ","ㄒㄧㄚˋ","ㄉㄜ˙","ㄉㄚˋ","ㄐㄧㄠˋ","ㄑㄧㄡˊ","ㄐㄧㄡˋ","，","ㄉㄢˋ","ㄋㄨㄥˊ","ㄈㄨ","ㄇㄣ˙","ㄧˇ","ㄨㄟˊ","ㄊㄚ","ㄧㄡˋ","ㄗㄞˋ","ㄕㄨㄛ","ㄏㄨㄤˇ","ㄦˊ","ㄅㄨˋ","ㄌㄧˇ","ㄏㄨㄟˋ","。"]
            },
            {
                image: "images/wolf_new_3.png",
                text: "最後羊群都被狼吃了，牧童才後悔不該隨便說謊。",
                zhuyin: ["ㄗㄨㄟˋ","ㄏㄡˋ","ㄧㄤˊ","ㄑㄩㄣˊ","ㄉㄡ","ㄅㄟˋ","ㄌㄤˊ","ㄔ","ㄌㄜ˙","，","ㄇㄨˋ","ㄊㄨㄥˊ","ㄘㄞˊ","ㄏㄡˋ","ㄏㄨㄟˇ","ㄅㄨˋ","ㄍㄞ","ㄙㄨㄟˊ","ㄅㄧㄢˋ","ㄕㄨㄛ","ㄏㄨㄤˇ","。"]
            },
            {
                image: "",
                text: "說謊是非常不好的行為，謊話說多了，大家就不再相信你了。牧童因為愛說謊，真正危險來臨時沒有人來幫助他。我們要做一個誠實的孩子，才能得到別人的信任！",
                zhuyin: ["ㄕㄨㄛ", "ㄏㄨㄤˇ", "ㄕˋ", "ㄈㄟ", "ㄔㄤˊ", "ㄅㄨˋ", "ㄏㄠˇ", "ㄉㄜ˙", "ㄒㄧㄥˊ", "ㄨㄟˊ", "，", "ㄏㄨㄤˇ", "ㄏㄨㄚˋ", "ㄕㄨㄛ", "ㄉㄨㄛ", "ㄌㄜ˙", "，", "ㄉㄚˋ", "ㄐㄧㄚ", "ㄐㄧㄡˋ", "ㄅㄨˊ", "ㄗㄞˋ", "ㄒㄧㄤ", "ㄒㄧㄣˋ", "ㄋㄧˇ", "ㄌㄜ˙", "。", "ㄇㄨˋ", "ㄊㄨㄥˊ", "ㄧㄣ", "ㄨㄟˋ", "ㄞˋ", "ㄕㄨㄛ", "ㄏㄨㄤˇ", "，", "ㄓㄣ", "ㄓㄥˋ", "ㄨㄟˊ", "ㄒㄧㄢˇ", "ㄌㄞˊ", "ㄌㄧㄣˊ", "ㄕˊ", "ㄇㄟˊ", "ㄧㄡˇ", "ㄖㄣˊ", "ㄌㄞˊ", "ㄅㄤ", "ㄓㄨˋ", "ㄊㄚ", "。", "ㄨㄛˇ", "ㄇㄣ˙", "ㄧㄠˋ", "ㄗㄨㄛˋ", "ㄧˊ", "ㄍㄜ˙", "ㄔㄥˊ", "ㄕˊ", "ㄉㄜ˙", "ㄏㄞˊ", "ㄗ˙", "，", "ㄘㄞˊ", "ㄋㄥˊ", "ㄉㄜˊ", "ㄉㄠˋ", "ㄅㄧㄝˊ", "ㄖㄣˊ", "ㄉㄜ˙", "ㄒㄧㄣˋ", "ㄖㄣˋ", "！"]
            }
        ]
    },
    redhood: {
        title: "小紅帽",
        scenes: [
            {
                image: "images/redhood_1.png",
                text: "從前有一個小女孩，她總是戴著一頂紅色的帽子，大家都叫她小紅帽。",
                zhuyin: ["ㄘㄨㄥˊ", "ㄑㄧㄢˊ", "ㄧㄡˇ", "ㄧˊ", "ㄍㄜ˙", "ㄒㄧㄠˇ", "ㄋㄩˇ", "ㄏㄞˊ", "，", "ㄊㄚ", "ㄗㄨㄥˇ", "ㄕˋ", "ㄉㄞˋ", "ㄓㄜ˙", "ㄧˋ", "ㄉㄧㄥˋ", "ㄏㄨㄥˊ", "ㄙㄜˋ", "ㄉㄜ˙", "ㄇㄠˋ", "ㄗ˙", "，", "ㄉㄚˋ", "ㄐㄧㄚ", "ㄉㄡ", "ㄐㄧㄠˋ", "ㄊㄚ", "ㄒㄧㄠˇ", "ㄏㄨㄥˊ", "ㄇㄠˋ", "。"]
            },
            {
                image: "images/redhood_1.png",
                text: "有一天，媽媽做了一籃子好吃的食物，請小紅帽送去給生病的外婆。",
                zhuyin: ["ㄧㄡˇ", "ㄧˋ", "ㄊㄧㄢ", "，", "ㄇㄚ", "ㄇㄚ", "ㄗㄨㄛˋ", "ㄌㄜ˙", "ㄧˋ", "ㄌㄢˊ", "ㄗ˙", "ㄏㄠˇ", "ㄔ", "ㄉㄜ˙", "ㄕˊ", "ㄨˋ", "，", "ㄑㄧㄥˇ", "ㄒㄧㄠˇ", "ㄏㄨㄥˊ", "ㄇㄠˋ", "ㄙㄨㄥˋ", "ㄑㄩˋ", "ㄍㄟˇ", "ㄕㄥ", "ㄅㄧㄥˋ", "ㄉㄜ˙", "ㄨㄞˋ", "ㄆㄛˊ", "。"]
            },
            {
                image: "images/redhood_1.png",
                text: "媽媽叮嚀說：「要走大路，不要在森林裡逗留，也不要和陌生人說話！」",
                zhuyin: ["ㄇㄚ", "ㄇㄚ", "ㄉㄧㄥ", "ㄋㄧㄥˊ", "ㄕㄨㄛ", "：", "「", "ㄧㄠˋ", "ㄗㄡˇ", "ㄉㄚˋ", "ㄌㄨˋ", "，", "ㄅㄨˊ", "ㄧㄠˋ", "ㄗㄞˋ", "ㄙㄣ", "ㄌㄧㄣˊ", "ㄌㄧˇ", "ㄉㄡˋ", "ㄌㄧㄡˊ", "，", "ㄧㄝˇ", "ㄅㄨˊ", "ㄧㄠˋ", "ㄏㄢˋ", "ㄇㄛˋ", "ㄕㄥ", "ㄖㄣˊ", "ㄕㄨㄛ", "ㄏㄨㄚˋ", "！", "」"]
            },
            {
                image: "images/redhood_2.png",
                text: "小紅帽提著籃子走進了森林，在路上遇到了一隻大野狼。",
                zhuyin: ["ㄒㄧㄠˇ", "ㄏㄨㄥˊ", "ㄇㄠˋ", "ㄊㄧˊ", "ㄓㄜ˙", "ㄌㄢˊ", "ㄗ˙", "ㄗㄡˇ", "ㄐㄧㄣˋ", "ㄌㄜ˙", "ㄙㄣ", "ㄌㄧㄣˊ", "，", "ㄗㄞˋ", "ㄌㄨˋ", "ㄕㄤˋ", "ㄩˋ", "ㄉㄠˋ", "ㄌㄜ˙", "ㄧˋ", "ㄓ", "ㄉㄚˋ", "ㄧㄝˇ", "ㄌㄤˊ", "。"]
            },
            {
                image: "images/redhood_2.png",
                text: "大野狼客氣地問：「小妹妹，你要去哪裡呀？」",
                zhuyin: ["ㄉㄚˋ", "ㄧㄝˇ", "ㄌㄤˊ", "ㄎㄜˋ", "ㄑㄧˋ", "ㄉㄜ˙", "ㄨㄣˋ", "：", "「", "ㄒㄧㄠˇ", "ㄇㄟˋ", "ㄇㄟˋ", "，", "ㄋㄧˇ", "ㄧㄠˋ", "ㄑㄩˋ", "ㄋㄚˇ", "ㄌㄧˇ", "ㄧㄚ", "？", "」"]
            },
            {
                image: "images/redhood_2.png",
                text: "小紅帽說：「我要去外婆家，外婆生病了，我要帶東西給她。」",
                zhuyin: ["ㄒㄧㄠˇ", "ㄏㄨㄥˊ", "ㄇㄠˋ", "ㄕㄨㄛ", "：", "「", "ㄨㄛˇ", "ㄧㄠˋ", "ㄑㄩˋ", "ㄨㄞˋ", "ㄆㄛˊ", "ㄐㄧㄚ", "，", "ㄨㄞˋ", "ㄆㄛˊ", "ㄕㄥ", "ㄅㄧㄥˋ", "ㄌㄜ˙", "，", "ㄨㄛˇ", "ㄧㄠˋ", "ㄉㄞˋ", "ㄉㄨㄥ", "ㄒㄧ", "ㄍㄟˇ", "ㄊㄚ", "。", "」"]
            },
            {
                image: "images/redhood_2.png",
                text: "壞心的大野狼決定要搶先趕到外婆家，把外婆吃掉再假扮外婆。",
                zhuyin: ["ㄏㄨㄞˋ", "ㄒㄧㄣ", "ㄉㄜ˙", "ㄉㄚˋ", "ㄧㄝˇ", "ㄌㄤˊ", "ㄐㄩㄝˊ", "ㄉㄧㄥˋ", "ㄧㄠˋ", "ㄑㄧㄤˇ", "ㄒㄧㄢ", "ㄍㄢˇ", "ㄉㄠˋ", "ㄨㄞˋ", "ㄆㄛˊ", "ㄐㄧㄚ", "，", "ㄅㄚˇ", "ㄨㄞˋ", "ㄆㄛˊ", "ㄔ", "ㄉㄧㄠˋ", "ㄗㄞˋ", "ㄐㄧㄚˇ", "ㄅㄢˋ", "ㄨㄞˋ", "ㄆㄛˊ", "。"]
            },
            {
                image: "images/redhood_3.png",
                text: "小紅帽到了外婆家，覺得外婆的眼睛、耳朵和嘴巴都怪怪的。",
                zhuyin: ["ㄒㄧㄠˇ", "ㄏㄨㄥˊ", "ㄇㄠˋ", "ㄉㄠˋ", "ㄌㄜ˙", "ㄨㄞˋ", "ㄆㄛˊ", "ㄐㄧㄚ", "，", "ㄐㄩㄝˊ", "ㄉㄜ˙", "ㄨㄞˋ", "ㄆㄛˊ", "ㄉㄜ˙", "ㄧㄢˇ", "ㄐㄧㄥ", "、", "ㄦˇ", "ㄉㄨㄛ", "ㄏㄢˋ", "ㄗㄨˇ", "ㄅㄚ", "ㄉㄡ", "ㄍㄨㄞˋ", "ㄍㄨㄞˋ", "ㄉㄜ˙", "。"]
            },
            {
                image: "images/redhood_3.png",
                text: "大野狼突然跳起來要吃小紅帽，小紅帽嚇得大聲尖叫。",
                zhuyin: ["ㄉㄚˋ", "ㄧㄝˇ", "ㄌㄤˊ", "ㄊㄨ", "ㄖㄢˊ", "ㄊㄧㄠˋ", "ㄑㄧˇ", "ㄌㄞˊ", "ㄧㄠˋ", "ㄔ", "ㄒㄧㄠˇ", "ㄏㄨㄥˊ", "ㄇㄠˋ", "，", "ㄒㄧㄠˇ", "ㄏㄨㄥˊ", "ㄇㄠˋ", "ㄒㄧㄚˋ", "ㄉㄜ˙", "ㄉㄚˋ", "ㄕㄥ", "ㄐㄧㄢ", "ㄐㄧㄠˋ", "。"]
            },
            {
                image: "images/redhood_3.png",
                text: "獵人聽到叫聲趕來，打走了大野狼，救出了外婆和小紅帽。",
                zhuyin: ["ㄌㄧㄝˋ", "ㄖㄣˊ", "ㄊㄧㄥ", "ㄉㄠˋ", "ㄐㄧㄠˋ", "ㄕㄥ", "ㄍㄢˇ", "ㄌㄞˊ", "，", "ㄉㄚˇ", "ㄗㄡˇ", "ㄌㄜ˙", "ㄉㄚˋ", "ㄧㄝˇ", "ㄌㄤˊ", "，", "ㄐㄧㄡˋ", "ㄔㄨ", "ㄌㄜ˙", "ㄨㄞˋ", "ㄆㄛˊ", "ㄏㄢˋ", "ㄒㄧㄠˇ", "ㄏㄨㄥˊ", "ㄇㄠˋ", "。"]
            },
            {
                image: "images/redhood_3.png",
                text: "小紅帽平安回到家，她記住了媽媽的話，以後再也不和陌生人說話了。",
                zhuyin: ["ㄒㄧㄠˇ", "ㄏㄨㄥˊ", "ㄇㄠˋ", "ㄆㄧㄥˊ", "ㄢ", "ㄏㄨㄟˊ", "ㄉㄠˋ", "ㄐㄧㄚ", "，", "ㄊㄚ", "ㄐㄧˋ", "ㄓㄨˋ", "ㄌㄜ˙", "ㄇㄚ", "ㄇㄚ", "ㄉㄜ˙", "ㄏㄨㄚˋ", "，", "ㄧˇ", "ㄏㄡˋ", "ㄗㄞˋ", "ㄧㄝˇ", "ㄅㄨˋ", "ㄏㄢˋ", "ㄇㄛˋ", "ㄕㄥ", "ㄖㄣˊ", "ㄕㄨㄛ", "ㄏㄨㄚˋ", "ㄌㄜ˙", "。"]
            },
            {
                image: "",
                text: "我們要聽從爸爸媽媽的叮嚀，不要和陌生人說話。小紅帽因為沒有遵守媽媽的話，差點遭遇了危險。記住要走安全的路，保護自己的安全最重要！",
                zhuyin: ["ㄨㄛˇ", "ㄇㄣ˙", "ㄧㄠˋ", "ㄊㄧㄥ", "ㄘㄨㄥˊ", "ㄅㄚˋ", "ㄅㄚ˙", "ㄇㄚ", "ㄇㄚ˙", "ㄉㄜ˙", "ㄉㄧㄥ", "ㄋㄧㄥˊ", "，", "ㄅㄨˊ", "ㄧㄠˋ", "ㄏㄢˋ", "ㄇㄛˋ", "ㄕㄥ", "ㄖㄣˊ", "ㄕㄨㄛ", "ㄏㄨㄚˋ", "。", "ㄒㄧㄠˇ", "ㄏㄨㄥˊ", "ㄇㄠˋ", "ㄧㄣ", "ㄨㄟˋ", "ㄇㄟˊ", "ㄧㄡˇ", "ㄗㄨㄣ", "ㄕㄡˇ", "ㄇㄚ", "ㄇㄚ˙", "ㄉㄜ˙", "ㄏㄨㄚˋ", "，", "ㄔㄚ", "ㄉㄧㄢˇ", "ㄗㄠ", "ㄩˋ", "ㄌㄜ˙", "ㄨㄟˊ", "ㄒㄧㄢˇ", "。", "ㄐㄧˋ", "ㄓㄨˋ", "ㄧㄠˋ", "ㄗㄡˇ", "ㄢ", "ㄑㄩㄢˊ", "ㄉㄜ˙", "ㄌㄨˋ", "，", "ㄅㄠˇ", "ㄏㄨˋ", "ㄗˋ", "ㄐㄧˇ", "ㄉㄜ˙", "ㄢ", "ㄑㄩㄢˊ", "ㄗㄨㄟˋ", "ㄓㄨㄥˋ", "ㄧㄠˋ", "！"]
            }
        ]
    }
};

let currentStory = null;
let currentSceneIndex = 0;
let synth = window.speechSynthesis;
let utterance = null;
let isPlaying = false;
let isPaused = false; // 獨立追蹤暫停狀態，用於修正 stop 按鈕 reset 行為
let playbackRate = 1.0;
let volume = 0.5;
let fontScale = 1.0; // 1.0 = 預設, range 0.5 ~ 2.0
let currentTextOffset = 0; // 當前正在念的文字偏移量(用於切換語速時不從頭念)
let lastSpokenIndex = 0;   // 最後念到的字元索引(絕對位置)
let playTimeout = null;

// UI Elements
const imgEl = document.getElementById("story-image");
const placeholderEl = document.getElementById("placeholder");
const subtitleEl = document.getElementById("subtitle-container");
const btnPlay = document.getElementById("btn-play");
const btnPause = document.getElementById("btn-pause");
const btnStop = document.getElementById("btn-stop");
const speedSelect = document.getElementById("speed-select");
const volSlider = document.getElementById("vol-slider");
const btnFontUp = document.getElementById("btn-font-up");
const btnFontDefault = document.getElementById("btn-font-default");
const btnFontDown = document.getElementById("btn-font-down");
const storySelect = document.getElementById("story-select");

// Load local voice preference if any to ensure Chinese
let voices = [];
synth.onvoiceschanged = () => {
    voices = synth.getVoices();
};

storySelect.addEventListener("change", () => {
    const storyKey = storySelect.value;
    if (storyKey) loadStory(storyKey);
});

// 當使用者點選或點擊下拉選單時，立刻停止負片漸層動畫
storySelect.addEventListener("mousedown", () => {
    storySelect.classList.remove("unselected");
});
storySelect.addEventListener("focus", () => {
    storySelect.classList.remove("unselected");
});

btnPlay.addEventListener("click", playStory);
btnPause.addEventListener("click", pauseStory);
btnStop.addEventListener("click", stopStory);
speedSelect.addEventListener("change", () => {
    const rate = parseFloat(speedSelect.value);
    if (!isNaN(rate)) {
        setSpeed(rate);
    }
});
volSlider.addEventListener("input", (e) => setVolume(parseFloat(e.target.value)));
btnFontUp.addEventListener("click", () => setFontScale(fontScale + 0.25));
btnFontDefault.addEventListener("click", () => setFontScale(1.0));
btnFontDown.addEventListener("click", () => setFontScale(fontScale - 0.25));

function updateControlButtons() {
    const hasStory = currentStory !== null;
    btnPlay.disabled = !hasStory || isPlaying;
    btnPause.disabled = !hasStory || !isPlaying;
    btnStop.disabled = !isPlaying && !isPaused; // 僅在播放中或暫停中才可停止
    speedSelect.disabled = !hasStory || !isPlaying;
    
    volSlider.disabled = !hasStory;
    volSlider.value = volume;

    // Update speed select value
    if (playbackRate === 1.0) {
        speedSelect.value = ""; // Show placeholder "調整播放速度..."
    } else {
        speedSelect.value = playbackRate.toFixed(1); // 確保 2.0 轉為 "2.0" 以符合 option 的 value
    }
    
    // Font scale btn states
    btnFontUp.disabled = fontScale >= 2.0;
    btnFontDown.disabled = fontScale <= 0.25;
    btnFontDefault.classList.toggle("active", fontScale === 1.0);
}

function loadStory(storyKey) {
    stopStory();
    playbackRate = 1.0; // 切換故事時，自動回復成預設的 1 倍速
    currentStory = storyData[storyKey];
    currentSceneIndex = 0;
    currentTextOffset = 0;
    lastSpokenIndex = 0;
    
    storySelect.value = storyKey;
    storySelect.classList.remove("unselected"); // 選擇故事書後停止負片漸層動畫

    renderScene();
    updateControlButtons();
}

function renderScene() {
    if (!currentStory || currentSceneIndex >= currentStory.scenes.length) {
        stopStory();
        return;
    }

    const scene = currentStory.scenes[currentSceneIndex];
    if (scene.image) {
        imgEl.src = scene.image;
        imgEl.style.display = "block";
        document.getElementById("image-container").style.display = "flex";
    } else {
        imgEl.style.display = "none";
        document.getElementById("image-container").style.display = "none";
    }
    placeholderEl.style.display = "none";

    subtitleEl.innerHTML = "";
    
    // Support correct ruby rendering:
    // Some punctuation marks shouldn't have ruby on top, we just handle them gracefully
    const chars = Array.from(scene.text);
    chars.forEach((char, index) => {
        if (['，', '。', '！', '？'].includes(char)) {
            const span = document.createElement("span");
            span.textContent = char;
            span.className = "punctuation";
            span.dataset.charIndex = index;
            subtitleEl.appendChild(span);
        } else {
            const ruby = document.createElement("ruby");
            ruby.textContent = char;
            ruby.dataset.charIndex = index;
            const rt = document.createElement("rt");
            
            const rawZhu = scene.zhuyin[index] || "";
            let baseZhu = rawZhu;
            let tone = "";
            let isLightTone = false;
            
            const tones = ['ˊ', 'ˇ', 'ˋ', '˙'];
            for (let t of tones) {
                if (rawZhu.includes(t)) {
                    tone = t;
                    baseZhu = rawZhu.replace(t, '');
                    if (t === '˙') isLightTone = true;
                    break;
                }
            }

            const baseHtml = baseZhu.split('').map(z => `<span>${z}</span>`).join('');
            
            rt.innerHTML = `
                <div class="zy-wrapper">
                    ${isLightTone ? `<div class="zy-light-tone">${tone}</div>` : ''}
                    <div class="zy-base">${baseHtml}</div>
                    ${!isLightTone && tone ? `<div class="zy-tone">${tone}</div>` : ''}
                </div>
            `;
            
            ruby.appendChild(rt);
            subtitleEl.appendChild(ruby);
        }
    });

    // Apply the current user-configured font scale (persists across pages)
    subtitleEl.style.setProperty('--font-scale', fontScale);
}

function playStory(isTransition = false) {
    if (!currentStory) return;

    if (playTimeout) {
        clearTimeout(playTimeout);
        playTimeout = null;
    }

    // 用自己的 isPaused 旗標判斷（不用 synth.paused，避免瀏覽器 bug）
    if (isPaused) {
        synth.resume();
        isPlaying = true;
        isPaused = false;
        updateControlButtons();
        return;
    }

    if (!isTransition) {
        // 若瀏覽器殘留 paused 狀態（切換故事後的 Chrome bug），先強制清除
        if (synth.paused) synth.resume();
        synth.cancel();
    }
    
    // 如果是重新播放，先重新渲染畫面(避免畫面還停在「故事結束囉」)
    if (currentSceneIndex === 0) {
        renderScene();
    }
    
    const scene = currentStory.scenes[currentSceneIndex];
    // 根據 offset 取出剩餘文字，實現中途切換語速不重頭念
    const textToSpeak = scene.text.substring(currentTextOffset);
    utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = "zh-TW";
    
    // 篩選出台灣口音的聲音 (zh-TW)
    if(voices.length > 0) {
        let twVoices = voices.filter(v => v.lang === 'zh-TW' || v.lang.includes('TW') || v.lang === 'zh_TW');
        if (twVoices.length === 0) twVoices = voices.filter(v => v.lang.includes('zh'));
        
        // 優先尋找台灣男聲來模擬香蕉哥哥
        let maleVoice = twVoices.find(v => v.name.toLowerCase().includes('zhiwei') || v.name.toLowerCase().includes('yunjhe'))
                     || twVoices.find(v => v.name.includes('男') || v.name.toLowerCase().includes('male'))
                     || twVoices.find(v => v.name.toLowerCase().includes('natural'))
                     || twVoices[0];
                     
        if (maleVoice) utterance.voice = maleVoice;
    }
    
    // 調整音調 (pitch) 和語速，模擬「香蕉哥哥」充滿活力、熱情高昂的兒童節目主持人語調
    utterance.pitch = 1.35; 
    utterance.rate = playbackRate * 1.05;
    utterance.volume = volume;

    // Word highlighting logic
    utterance.onboundary = (event) => {
        if (!isPlaying || isPaused) return; // 播放暫停時，忽略邊界標記更新

        if (event.name === 'word' || event.name === 'sentence') {
            // 計算絕對索引 (偏移量 + 目前 utterance 的索引)
            const absoluteIndex = currentTextOffset + event.charIndex;
            lastSpokenIndex = absoluteIndex;

            // Revert all highlights
            Array.from(subtitleEl.children).forEach(el => {
                el.classList.remove('highlight-text');
            });
            
            // Apply highlight
            const len = event.charLength || 1; 
            
            for (let i = absoluteIndex; i < absoluteIndex + len; i++) {
                const el = subtitleEl.querySelector(`[data-char-index="${i}"]`);
                if (el) el.classList.add('highlight-text');
            }
        }
    };

    utterance.onend = () => {
        if (!isPlaying || isPaused) return; // 若非播放中（如暫停或停止），則不處理 onend

        currentSceneIndex++;
        currentTextOffset = 0; // 進入下一場景時重置偏移量
        lastSpokenIndex = 0;
        if (currentSceneIndex < currentStory.scenes.length) {
            renderScene();
            playStory(true); 
        } else {
            stopStory();
            subtitleEl.innerHTML = "<span style='font-size:2.2rem; font-weight:bold; color:#ff9a9e; animation: fadeIn 1s;'>故事結束囉！</span>";
        }
    };

    utterance.onerror = (event) => {
        if(event.error !== 'canceled' && event.error !== 'interrupted') {
            console.error("Speech Synthesis Error", event);
        }
    }

    if (isTransition) {
        synth.speak(utterance);
        isPlaying = true;
        isPaused = false;
        updateControlButtons();
    } else {
        isPlaying = true;
        isPaused = false;
        updateControlButtons();

        playTimeout = setTimeout(() => {
            synth.speak(utterance);
            playTimeout = null;
        }, 150);
    }
}

function pauseStory() {
    if (playTimeout) {
        clearTimeout(playTimeout);
        playTimeout = null;
    }
    if (synth.speaking || isPlaying) {
        synth.pause();
        isPlaying = false;
        isPaused = true;
        updateControlButtons();
    }
}

function stopStory() {
    if (playTimeout) {
        clearTimeout(playTimeout);
        playTimeout = null;
    }
    // 瀏覽器 bug：暫停中呼叫 cancel() 可能無效，必須先 resume() 再 cancel()
    if (synth.paused) synth.resume();
    synth.cancel();
    isPlaying = false;
    isPaused = false;
    currentSceneIndex = 0;
    currentTextOffset = 0;
    lastSpokenIndex = 0;
    if (currentStory) {
        renderScene();
    }
    updateControlButtons();
}

function setSpeed(rate) {
    playbackRate = rate;
    
    if (isPlaying) {
        currentTextOffset = lastSpokenIndex; // 儲存目前的念經進度
        synth.cancel();
        playStory();
    }
    updateControlButtons();
}

function setVolume(newVol) {
    // 解決 JavaScript 浮點數運算誤差問題 (如 0.1 + 0.2 = 0.30000000000000004)
    newVol = Math.round(newVol * 10) / 10;
    volume = Math.max(0, Math.min(1, newVol));
    
    // 注意：網頁無法直接改變 Windows 系統音量。
    // 這個 fetch 是預留給您的 C# WPF 或本機伺服器來串接系統音量用的
    // fetch(`http://localhost:5000/setVolume?level=${volume * 100}`).catch(e => {});

    // 不在此處呼叫 synth.cancel() 與 playStory()，讓目前這句話繼續播完
    // 音量的變更會在下一句話(下一個 utterance)開始時自動套用
    
    updateControlButtons();
}

function setFontScale(newScale) {
    // 限制在 0.25 ~ 2.0 之間，步幅精度修正
    newScale = Math.round(newScale * 100) / 100;
    fontScale = Math.max(0.25, Math.min(2.0, newScale));
    // 套用到 subtitle container 的 CSS 變數（持續到下一頁）
    subtitleEl.style.setProperty('--font-scale', fontScale);
    updateControlButtons();
}

updateControlButtons();

