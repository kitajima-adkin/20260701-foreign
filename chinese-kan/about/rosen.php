<?php

	if ($_POST['flg'] == 1){
		//検索文字列取得
		$word = $_POST['line'];

		// XSSチェック
		if (preg_match('/[&<>"\']/', $word)) {
			$err_ret = array();

			// JSON関数がない場合
			if (!function_exists('json_encode')) {
				require_once 'JSON.php';
				$s = new Services_JSON();
				echo $s->encodeUnsafe($err_ret);
			} else {
				echo json_encode($err_ret);
			}
			exit;
		}

		//候補取得
		$alphabetTags = getAlphabetTags($word);

		//候補から検索
		$results = array();
		foreach($alphabetTags as $key=>$value){
			$results[] = $value;
		}
		
		// 結果を返す
		$res_array	= array(
			'status_code'	=> "200",
			'status_msg'	=> "",
			'results' 		=> $results,
		);

		// JSON関数がない場合
		if (!function_exists('json_encode')) {
			require_once 'JSON.php';
			$s = new Services_JSON();
			echo $s->encodeUnsafe($res_array);
		} else {
			echo json_encode($res_array);
		}
	}
	
	if ($_POST['flg'] == 2){
		//候補取得
		$availableTags = getAvailableTags();

		//検索文字列取得
		$word = $_POST['line'] . $_POST['No'];

		// XSSチェック
		if (preg_match('/[&<>"\']/', $word)) {
			$err_ret = array();

			// JSON関数がない場合
			if (!function_exists('json_encode')) {
				require_once 'JSON.php';
				$s = new Services_JSON();
				echo $s->encodeUnsafe($err_ret);
			} else {
				echo json_encode($err_ret);
			}
			exit;
		}

		//候補から検索
		$results = array();
		foreach($availableTags as $key=>$value){
			if ($word == $key){
				$results = $value;
			}
		}

		// 結果を返す
		$res_array	= array(
			'status_code'	=> "200",
			'status_msg'	=> "",
			'ekimei' 		=> $results,
		);

		// JSON関数がない場合
		if (!function_exists('json_encode')) {
			require_once 'JSON.php';
			$s = new Services_JSON();
			echo $s->encodeUnsafe($res_array);
		} else {
			echo json_encode($res_array);
		}
	}

	if ($_POST['flg'] == 3){
		//候補取得
		$uselineTags = getUseLineTags();

		//検索文字列取得
		$word = $_POST['line'];

		// XSSチェック
		if (preg_match('/[&<>"\']/', $word)) {
			$err_ret = array();

			// JSON関数がない場合
			if (!function_exists('json_encode')) {
				require_once 'JSON.php';
				$s = new Services_JSON();
				echo $s->encodeUnsafe($err_ret);
			} else {
				echo json_encode($err_ret);
			}
			exit;
		}

		foreach($uselineTags as $key=>$value){
			if ($word == $key){
				$results = explode("―", $value);
			}
		}
		
		// 結果を返す
		$res_array	= array(
			'status_code'	=> "200",
			'status_msg'	=> "",
			'ekimei' 		=> $results[0],
			'gesha' 		=> $results[1],
		);

		// JSON関数がない場合
		if (!function_exists('json_encode')) {
			require_once 'JSON.php';
			$s = new Services_JSON();
			echo $s->encodeUnsafe($res_array);
		} else {
			echo json_encode($res_array);
		}
	}

	//---------------
	//駅名候補返却
	//---------------
	function getAvailableTags(){
		$Tags = array(
			"Ａ01"		=>	"Osaka-Namba",
			"Ａ02"		=>	"Kintetsu-Nippombashi",
			"Ａ03"		=>	"Osaka-Uehommachi",
			"Ａ04"		=>	"Tsuruhashi",
			"Ａ05"		=>	"Imazato",
			"Ａ06"		=>	"Fuse",
			"Ａ07"		=>	"Kawachi-Eiwa",
			"Ａ08"		=>	"Kawachi-Kosaka",
			"Ａ09"		=>	"Yaenosato",
			"Ａ10"		=>	"Wakae-Iwata",
			"Ａ11"		=>	"Kawachi-Hanazono",
			"Ａ12"		=>	"Higashi-Hanazono",
			"Ａ13"		=>	"Hyotan-yama",
			"Ａ14"		=>	"Hiraoka",
			"Ａ15"		=>	"Nukata",
			"Ａ16"		=>	"Ishikiri",
			"Ａ17"		=>	"Ikoma",
			"Ａ18"		=>	"Higashi-Ikoma",
			"Ａ19"		=>	"Tomio",
			"Ａ20"		=>	"Gakuemmae",
			"Ａ21"		=>	"Ayameike",
			"Ａ26"		=>	"Yamato-Saidaiji",
			"Ａ27"		=>	"Shin-Omiya",
			"Ａ28"		=>	"Kintetsu-Nara",
			"Ｂ01"		=>	"Kyoto",
			"Ｂ02"		=>	"Toji",
			"Ｂ03"		=>	"Jujo",
			"Ｂ04"		=>	"Kamitobaguchi",
			"Ｂ05"		=>	"Takeda",
			"Ｂ06"		=>	"Fushimi",
			"Ｂ07"		=>	"Kintetsu-Tambabashi",
			"Ｂ08"		=>	"Momoyamagoryomae",
			"Ｂ09"		=>	"Mukaijima",
			"Ｂ10"		=>	"Ogura",
			"Ｂ11"		=>	"Iseda",
			"Ｂ12"		=>	"Okubo",
			"Ｂ13"		=>	"Kutsukawa",
			"Ｂ14"		=>	"Terada",
			"Ｂ15"		=>	"Tonosho",
			"Ｂ16"		=>	"Shin-Tanabe",
			"Ｂ17"		=>	"Kodo",
			"Ｂ18"		=>	"Miyamaki",
			"Ｂ19"		=>	"Kintetsu-Miyazu",
			"Ｂ20"		=>	"Komada",
			"Ｂ21"		=>	"Shin-Hosono",
			"Ｂ22"		=>	"Kizugawadai",
			"Ｂ23"		=>	"Yamadagawa",
			"Ｂ24"		=>	"Takanohara",
			"Ｂ25"		=>	"Heijo",
			"Ｂ26"		=>	"Yamato-Saidaiji",
			"Ｂ27"		=>	"Amagatsuji",
			"Ｂ28"		=>	"Nishinokyo",
			"Ｂ29"		=>	"Kujo",
			"Ｂ30"		=>	"Kintetsu-Koriyama",
			"Ｂ31"		=>	"Tsutsui",
			"Ｂ32"		=>	"Hirahata",
			"Ｂ33"		=>	"Family-koemmae",
			"Ｂ34"		=>	"Yuzaki",
			"Ｂ35"		=>	"Iwami",
			"Ｂ36"		=>	"Tawaramoto",
			"Ｂ37"		=>	"Kasanui",
			"Ｂ38"		=>	"Ninokuchi",
			"Ｂ39"		=>	"Yamato-Yagi",
			"Ｂ40"		=>	"Yagi-nishiguchi",
			"Ｂ41"		=>	"Unebigoryomae",
			"Ｂ42"		=>	"Kashiharajingu-mae",
			"Ｃ23"		=>	"Nagata",
			"Ｃ24"		=>	"Aramoto",
			"Ｃ25"		=>	"Yoshita",
			"Ｃ26"		=>	"Shin-Ishikiri",
			"Ｃ27"		=>	"Ikoma",
			"Ｃ28"		=>	"Shiraniwadai",
			"Ｃ29"		=>	"Gakken-Kita-Ikoma",
			"Ｃ30"		=>	"Gakken-Nara-Tomigaoka",
			"Ｄ03"		=>	"Osaka-Uehommachi",
			"Ｄ04"		=>	"Tsuruhashi",
			"Ｄ05"		=>	"Imazato",
			"Ｄ06"		=>	"Fuse",
			"Ｄ07"		=>	"Shuntokumichi",
			"Ｄ08"		=>	"Nagase",
			"Ｄ09"		=>	"Mito",
			"Ｄ10"		=>	"Kyuhojiguchi",
			"Ｄ11"		=>	"Kintetsu-Yao",
			"Ｄ12"		=>	"Kawachi-Yamamoto",
			"Ｄ13"		=>	"Takayasu",
			"Ｄ14"		=>	"Onji",
			"Ｄ15"		=>	"Hozenji",
			"Ｄ16"		=>	"Katashimo",
			"Ｄ17"		=>	"Ando",
			"Ｄ18"		=>	"Kawachi-Kokubu",
			"Ｄ19"		=>	"Osakakyoikudaimae",
			"Ｄ20"		=>	"Sekiya",
			"Ｄ21"		=>	"Nijo",
			"Ｄ22"		=>	"Kintetsu-Shimoda",
			"Ｄ23"		=>	"Goido",
			"Ｄ24"		=>	"Tsukiyama",
			"Ｄ25"		=>	"Yamato-Takada",
			"Ｄ26"		=>	"Matsuzuka",
			"Ｄ27"		=>	"Masuga",
			"Ｄ39"		=>	"Yamato-Yagi",
			"Ｄ40"		=>	"Miminashi",
			"Ｄ41"		=>	"Daifuku",
			"Ｄ42"		=>	"Sakurai",
			"Ｄ43"		=>	"Yamato-Asakura",
			"Ｄ44"		=>	"Hasedera",
			"Ｄ45"		=>	"Haibara",
			"Ｄ46"		=>	"Muroguchi-Ono",
			"Ｄ47"		=>	"Sambommatsu",
			"Ｄ48"		=>	"Akameguchi",
			"Ｄ49"		=>	"Nabari",
			"Ｄ50"		=>	"Kikyogaoka",
			"Ｄ51"		=>	"Mihata",
			"Ｄ52"		=>	"Iga-Kambe",
			"Ｄ53"		=>	"Aoyamacho",
			"Ｄ54"		=>	"Iga-Kozu",
			"Ｄ55"		=>	"Nishi-Aoyama",
			"Ｄ56"		=>	"Higashi-Aoyama",
			"Ｄ57"		=>	"Sakakibara-onsenguchi",
			"Ｄ58"		=>	"Omitsu",
			"Ｄ59"		=>	"Ise-Ishibashi",
			"Ｄ60"		=>	"Kawai-Takaoka",
			"Ｄ61"		=>	"Ise-Nakagawa",
			"Ｅ01"		=>	"Kintetsu-Nagoya",
			"Ｅ02"		=>	"Komeno",
			"Ｅ03"		=>	"Kogane",
			"Ｅ04"		=>	"Kasumori",
			"Ｅ05"		=>	"Kintetsu-Hatta",
			"Ｅ06"		=>	"Fushiya",
			"Ｅ07"		=>	"Toda",
			"Ｅ08"		=>	"Kintetsu-Kanie",
			"Ｅ09"		=>	"Tomiyoshi",
			"Ｅ10"		=>	"Sakogi",
			"Ｅ11"		=>	"Kintetsu-Yatomi",
			"Ｅ12"		=>	"Kintetsu-Nagashima",
			"Ｅ13"		=>	"Kuwana",
			"Ｅ14"		=>	"Masuo",
			"Ｅ15"		=>	"Ise-Asahi",
			"Ｅ16"		=>	"Kawagoe-Tomisuhara",
			"Ｅ17"		=>	"Kintetsu-Tomida",
			"Ｅ18"		=>	"Kasumigaura",
			"Ｅ19"		=>	"Akuragawa",
			"Ｅ20"		=>	"Kawaramachi",
			"Ｅ21"		=>	"Kintetsu-Yokkaichi",
			"Ｅ22"		=>	"Shinsho",
			"Ｅ23"		=>	"Miyamado",
			"Ｅ24"		=>	"Shiohama",
			"Ｅ25"		=>	"Kita-Kusu",
			"Ｅ26"		=>	"Kusu",
			"Ｅ27"		=>	"Nagonoura",
			"Ｅ28"		=>	"Mida",
			"Ｅ29"		=>	"Ise-Wakamatsu",
			"Ｅ30"		=>	"Chiyozaki",
			"Ｅ31"		=>	"Shiroko",
			"Ｅ32"		=>	"Tsuzumigaura",
			"Ｅ33"		=>	"Isoyama",
			"Ｅ34"		=>	"Chisato",
			"Ｅ35"		=>	"Toyotsu-Ueno",
			"Ｅ36"		=>	"Shiratsuka",
			"Ｅ37"		=>	"Takadahonzan",
			"Ｅ38"		=>	"Edobashi",
			"Ｅ39"		=>	"Tsu",
			"Ｅ40"		=>	"Tsu-shimmachi",
			"Ｅ41"		=>	"Minamigaoka",
			"Ｅ42"		=>	"Hisai",
			"Ｅ43"		=>	"Momozono",
			"Ｅ61"		=>	"Ise-Nakagawa",
			"Ｆ01"		=>	"Osaka-Abenobashi",
			"Ｆ02"		=>	"Koboreguchi",
			"Ｆ03"		=>	"Kita-Tanabe",
			"Ｆ04"		=>	"Imagawa",
			"Ｆ05"		=>	"Harinakano",
			"Ｆ06"		=>	"Yata",
			"Ｆ07"		=>	"Kawachi-Amami",
			"Ｆ08"		=>	"Nunose",
			"Ｆ09"		=>	"Takaminosato",
			"Ｆ10"		=>	"Kawachi-Matsubara",
			"Ｆ11"		=>	"Eganosho",
			"Ｆ12"		=>	"Takawashi",
			"Ｆ13"		=>	"Fujiidera",
			"Ｆ14"		=>	"Hajinosato",
			"Ｆ15"		=>	"Domyoji",
			"Ｆ16"		=>	"Furuichi",
			"Ｆ17"		=>	"Komagatani",
			"Ｆ18"		=>	"Kaminotaishi",
			"Ｆ19"		=>	"Nijozan",
			"Ｆ20"		=>	"Nijojinjaguchi",
			"Ｆ21"		=>	"Taimadera",
			"Ｆ22"		=>	"Iwaki",
			"Ｆ23"		=>	"Shakudo",
			"Ｆ24"		=>	"Takadashi",
			"Ｆ25"		=>	"Ukiana",
			"Ｆ26"		=>	"Bojo",
			"Ｆ27"		=>	"Kashiharajingu-nishiguchi",
			"Ｆ42"		=>	"Kashiharajingu-mae",
			"Ｆ43"		=>	"Okadera",
			"Ｆ44"		=>	"Asuka",
			"Ｆ45"		=>	"Tsubosakayama",
			"Ｆ46"		=>	"Ichio",
			"Ｆ47"		=>	"Kuzu",
			"Ｆ48"		=>	"Yoshinoguchi",
			"Ｆ49"		=>	"Kusurimizu",
			"Ｆ50"		=>	"Fukugami",
			"Ｆ51"		=>	"Oada",
			"Ｆ52"		=>	"Shimoichiguchi",
			"Ｆ53"		=>	"Koshibe",
			"Ｆ54"		=>	"Muda",
			"Ｆ55"		=>	"Yamato-Kamiichi",
			"Ｆ56"		=>	"Yoshinojingu",
			"Ｆ57"		=>	"Yoshino",
			"Ｇ17"		=>	"Ikoma",
			"Ｇ18"		=>	"Nabata",
			"Ｇ19"		=>	"Ichibu",
			"Ｇ20"		=>	"Minami-Ikoma",
			"Ｇ21"		=>	"Haginodai",
			"Ｇ22"		=>	"Higashiyama",
			"Ｇ23"		=>	"Motosanjoguchi",
			"Ｇ24"		=>	"Heguri",
			"Ｇ25"		=>	"Tatsutagawa",
			"Ｇ26"		=>	"Seyakitaguchi",
			"Ｇ27"		=>	"Shigisanshita",
			"Ｇ28"		=>	"Oji",
			"Ｈ32"		=>	"Hirahata",
			"Ｈ33"		=>	"Nikaido",
			"Ｈ34"		=>	"Senzai",
			"Ｈ35"		=>	"Tenri",
			"Ｉ36"		=>	"Nishi-Tawaramoto",
			"Ｉ37"		=>	"Kuroda",
			"Ｉ38"		=>	"Tajima",
			"Ｉ39"		=>	"Hashio",
			"Ｉ40"		=>	"Ikebe",
			"Ｉ41"		=>	"Samitagawa",
			"Ｉ42"		=>	"Owada",
			"Ｉ43"		=>	"Shin-Oji",
			"Ｊ12"		=>	"Kawachi-Yamamoto",
			"Ｊ13"		=>	"Hattorigawa",
			"Ｊ14"		=>	"Shigisanguchi",
			"Ｋ21"		=>	"Kintetsu-Yokkaichi",
			"Ｋ22"		=>	"Nakagawara",
			"Ｋ23"		=>	"Ise-Matsumoto",
			"Ｋ24"		=>	"Ise-Kawashima",
			"Ｋ25"		=>	"Takatsuno",
			"Ｋ26"		=>	"Sakura",
			"Ｋ27"		=>	"Komono",
			"Ｋ28"		=>	"Naka-Komono",
			"Ｋ29"		=>	"Obaneen",
			"Ｋ30"		=>	"Yunoyama-onsen",
			"Ｌ29"		=>	"Ise-Wakamatsu",
			"Ｌ30"		=>	"Yanagi",
			"Ｌ31"		=>	"Suzukashi",
			"Ｌ32"		=>	"Mikkaichi",
			"Ｌ33"		=>	"Hiratacho",
			"Ｍ61"		=>	"Ise-Nakagawa",
			"Ｍ62"		=>	"Ise-Nakahara",
			"Ｍ63"		=>	"Matsugasaki",
			"Ｍ64"		=>	"Matsusaka",
			"Ｍ65"		=>	"Higashi-Matsusaka",
			"Ｍ66"		=>	"Kushida",
			"Ｍ67"		=>	"Koishiro",
			"Ｍ68"		=>	"Saiku",
			"Ｍ69"		=>	"Myojo",
			"Ｍ70"		=>	"Akeno",
			"Ｍ71"		=>	"Obata",
			"Ｍ72"		=>	"Miyamachi",
			"Ｍ73"		=>	"Iseshi",
			"Ｍ74"		=>	"Ujiyamada",
			"Ｍ75"		=>	"Isuzugawa",
			"Ｍ76"		=>	"Asama",
			"Ｍ77"		=>	"Ikenoura",
			"Ｍ78"		=>	"Toba",
			"Ｍ79"		=>	"Nakanogo",
			"Ｍ80"		=>	"Shima-Akasaki",
			"Ｍ81"		=>	"Funatsu",
			"Ｍ82"		=>	"Kamo",
			"Ｍ83"		=>	"Matsuo",
			"Ｍ84"		=>	"Shiraki",
			"Ｍ85"		=>	"Gochi",
			"Ｍ86"		=>	"Kutsukake",
			"Ｍ87"		=>	"Kaminogo",
			"Ｍ88"		=>	"Shima-Isobe",
			"Ｍ89"		=>	"Anagawa",
			"Ｍ90"		=>	"Shima-Yokoyama",
			"Ｍ91"		=>	"Ugata",
			"Ｍ92"		=>	"Shima-Shimmei",
			"Ｍ93"		=>	"Kashikojima",
			"Ｎ15"		=>	"Domyoji",
			"Ｎ16"		=>	"Kashiwara-minamiguchi",
			"Ｎ17"		=>	"Kashiwara",
			"Ｏ16"		=>	"Furuichi",
			"Ｏ17"		=>	"Kishi",
			"Ｏ18"		=>	"Tondabayashi",
			"Ｏ19"		=>	"Tondabayashi-nishiguchi",
			"Ｏ20"		=>	"Kawanishi",
			"Ｏ21"		=>	"Takidanifudo",
			"Ｏ22"		=>	"Shionomiya",
			"Ｏ23"		=>	"Kawachi-Nagano",
			"Ｐ23"		=>	"Shakudo",
			"Ｐ24"		=>	"Kintetsu-Shinjo",
			"Ｐ25"		=>	"Oshimi",
			"Ｐ26"		=>	"Kintetsu-Gose",
			"Ｙ17"		=>	"Toriimae",
			"Ｙ18"		=>	"Hozanji",
			"Ｙ19"		=>	"Umeyashiki",
			"Ｙ20"		=>	"Kasumigaoka",
			"Ｙ21"		=>	"Ikomasanjo",
			"Ｚ14"		=>	"Shigisanguchi",
			"Ｚ15"		=>	"Takayasuyama",
		);
		return $Tags;
	}

	//---------------
	//記号から数字候補返却
	//---------------
	function getAlphabetTags($word){
		if ($word == 'Ａ'){
			$Tags = array(
				"1"		=>	"01",
				"2"		=>	"02",
				"3"		=>	"03",
				"4"		=>	"04",
				"5"		=>	"05",
				"6"		=>	"06",
				"7"		=>	"07",
				"8"		=>	"08",
				"9"		=>	"09",
				"10"		=>	"10",
				"11"		=>	"11",
				"12"		=>	"12",
				"13"		=>	"13",
				"14"		=>	"14",
				"15"		=>	"15",
				"16"		=>	"16",
				"17"		=>	"17",
				"18"		=>	"18",
				"19"		=>	"19",
				"20"		=>	"20",
				"21"		=>	"21",
				"22"		=>	"26",
				"23"		=>	"27",
				"24"		=>	"28",
			);
		}
		if ($word == 'Ｂ'){
			$Tags = array(
				"1"		=>	"01",
				"2"		=>	"02",
				"3"		=>	"03",
				"4"		=>	"04",
				"5"		=>	"05",
				"6"		=>	"06",
				"7"		=>	"07",
				"8"		=>	"08",
				"9"		=>	"09",
				"10"		=>	"10",
				"11"		=>	"11",
				"12"		=>	"12",
				"13"		=>	"13",
				"14"		=>	"14",
				"15"		=>	"15",
				"16"		=>	"16",
				"17"		=>	"17",
				"18"		=>	"18",
				"19"		=>	"19",
				"20"		=>	"20",
				"21"		=>	"21",
				"22"		=>	"22",
				"23"		=>	"23",
				"24"		=>	"24",
				"25"		=>	"25",
				"26"		=>	"26",
				"27"		=>	"27",
				"28"		=>	"28",
				"29"		=>	"29",
				"30"		=>	"30",
				"31"		=>	"31",
				"32"		=>	"32",
				"33"		=>	"33",
				"34"		=>	"34",
				"35"		=>	"35",
				"36"		=>	"36",
				"37"		=>	"37",
				"38"		=>	"38",
				"39"		=>	"39",
				"40"		=>	"40",
				"41"		=>	"41",
				"42"		=>	"42",
			);
		}
		if ($word == 'Ｃ'){
			$Tags = array(
				"1"		=>	"23",
				"2"		=>	"24",
				"3"		=>	"25",
				"4"		=>	"26",
				"5"		=>	"27",
				"6"		=>	"28",
				"7"		=>	"29",
				"8"		=>	"30",
			);
		}
		if ($word == 'Ｄ'){
			$Tags = array(
				"1"		=>	"03",
				"2"		=>	"04",
				"3"		=>	"05",
				"4"		=>	"06",
				"5"		=>	"07",
				"6"		=>	"08",
				"7"		=>	"09",
				"8"		=>	"10",
				"9"		=>	"11",
				"10"		=>	"12",
				"11"		=>	"13",
				"12"		=>	"14",
				"13"		=>	"15",
				"14"		=>	"16",
				"15"		=>	"17",
				"16"		=>	"18",
				"17"		=>	"19",
				"18"		=>	"20",
				"19"		=>	"21",
				"20"		=>	"22",
				"21"		=>	"23",
				"22"		=>	"24",
				"23"		=>	"25",
				"24"		=>	"26",
				"25"		=>	"27",
				"26"		=>	"39",
				"27"		=>	"40",
				"28"		=>	"41",
				"29"		=>	"42",
				"30"		=>	"43",
				"31"		=>	"44",
				"32"		=>	"45",
				"33"		=>	"46",
				"34"		=>	"47",
				"35"		=>	"48",
				"36"		=>	"49",
				"37"		=>	"50",
				"38"		=>	"51",
				"39"		=>	"52",
				"40"		=>	"53",
				"41"		=>	"54",
				"42"		=>	"55",
				"43"		=>	"56",
				"44"		=>	"57",
				"45"		=>	"58",
				"46"		=>	"59",
				"47"		=>	"60",
				"48"		=>	"61",
			);
		}
		if ($word == 'Ｅ'){
			$Tags = array(
				"1"		=>	"01",
				"2"		=>	"02",
				"3"		=>	"03",
				"4"		=>	"04",
				"5"		=>	"05",
				"6"		=>	"06",
				"7"		=>	"07",
				"8"		=>	"08",
				"9"		=>	"09",
				"10"		=>	"10",
				"11"		=>	"11",
				"12"		=>	"12",
				"13"		=>	"13",
				"14"		=>	"14",
				"15"		=>	"15",
				"16"		=>	"16",
				"17"		=>	"17",
				"18"		=>	"18",
				"19"		=>	"19",
				"20"		=>	"20",
				"21"		=>	"21",
				"22"		=>	"22",
				"23"		=>	"23",
				"24"		=>	"24",
				"25"		=>	"25",
				"26"		=>	"26",
				"27"		=>	"27",
				"28"		=>	"28",
				"29"		=>	"29",
				"30"		=>	"30",
				"31"		=>	"31",
				"32"		=>	"32",
				"33"		=>	"33",
				"34"		=>	"34",
				"35"		=>	"35",
				"36"		=>	"36",
				"37"		=>	"37",
				"38"		=>	"38",
				"39"		=>	"39",
				"40"		=>	"40",
				"41"		=>	"41",
				"42"		=>	"42",
				"43"		=>	"43",
				"44"		=>	"61",
			);
		}
		if ($word == 'Ｆ'){
			$Tags = array(
				"1"		=>	"01",
				"2"		=>	"02",
				"3"		=>	"03",
				"4"		=>	"04",
				"5"		=>	"05",
				"6"		=>	"06",
				"7"		=>	"07",
				"8"		=>	"08",
				"9"		=>	"09",
				"10"		=>	"10",
				"11"		=>	"11",
				"12"		=>	"12",
				"13"		=>	"13",
				"14"		=>	"14",
				"15"		=>	"15",
				"16"		=>	"16",
				"17"		=>	"17",
				"18"		=>	"18",
				"19"		=>	"19",
				"20"		=>	"20",
				"21"		=>	"21",
				"22"		=>	"22",
				"23"		=>	"23",
				"24"		=>	"24",
				"25"		=>	"25",
				"26"		=>	"26",
				"27"		=>	"27",
				"28"		=>	"42",
				"29"		=>	"43",
				"30"		=>	"44",
				"31"		=>	"45",
				"32"		=>	"46",
				"33"		=>	"47",
				"34"		=>	"48",
				"35"		=>	"49",
				"36"		=>	"50",
				"37"		=>	"51",
				"38"		=>	"52",
				"39"		=>	"53",
				"40"		=>	"54",
				"41"		=>	"55",
				"42"		=>	"56",
				"43"		=>	"57",
			);
		}
		if ($word == 'Ｇ'){
			$Tags = array(
				"1"		=>	"17",
				"2"		=>	"18",
				"3"		=>	"19",
				"4"		=>	"20",
				"5"		=>	"21",
				"6"		=>	"22",
				"7"		=>	"23",
				"8"		=>	"24",
				"9"		=>	"25",
				"10"		=>	"26",
				"11"		=>	"27",
				"12"		=>	"28",
			);
		}
		if ($word == 'Ｈ'){
			$Tags = array(
				"1"		=>	"32",
				"2"		=>	"33",
				"3"		=>	"34",
				"4"		=>	"35",
			);
		}
		if ($word == 'Ｉ'){
			$Tags = array(
				"1"		=>	"36",
				"2"		=>	"37",
				"3"		=>	"38",
				"4"		=>	"39",
				"5"		=>	"40",
				"6"		=>	"41",
				"7"		=>	"42",
				"8"		=>	"43",
			);
		}
		if ($word == 'Ｊ'){
			$Tags = array(
				"1"		=>	"12",
				"2"		=>	"13",
				"3"		=>	"14",
			);
		}
		if ($word == 'Ｋ'){
			$Tags = array(
				"1"		=>	"21",
				"2"		=>	"22",
				"3"		=>	"23",
				"4"		=>	"24",
				"5"		=>	"25",
				"6"		=>	"26",
				"7"		=>	"27",
				"8"		=>	"28",
				"9"		=>	"29",
				"10"		=>	"30",
			);
		}
		if ($word == 'Ｌ'){
			$Tags = array(
				"1"		=>	"29",
				"2"		=>	"30",
				"3"		=>	"31",
				"4"		=>	"32",
				"5"		=>	"33",
			);		}
		if ($word == 'Ｍ'){
			$Tags = array(
				"1"		=>	"61",
				"2"		=>	"62",
				"3"		=>	"63",
				"4"		=>	"64",
				"5"		=>	"65",
				"6"		=>	"66",
				"7"		=>	"67",
				"8"		=>	"68",
				"9"		=>	"69",
				"10"		=>	"70",
				"11"		=>	"71",
				"12"		=>	"72",
				"13"		=>	"73",
				"14"		=>	"74",
				"15"		=>	"75",
				"16"		=>	"76",
				"17"		=>	"77",
				"18"		=>	"78",
				"19"		=>	"79",
				"20"		=>	"80",
				"21"		=>	"81",
				"22"		=>	"82",
				"23"		=>	"83",
				"24"		=>	"84",
				"25"		=>	"85",
				"26"		=>	"86",
				"27"		=>	"87",
				"28"		=>	"88",
				"29"		=>	"89",
				"30"		=>	"90",
				"31"		=>	"91",
				"32"		=>	"92",
				"33"		=>	"93",
			);
		}
		if ($word == 'Ｎ'){
			$Tags = array(
				"1"		=>	"15",
				"2"		=>	"16",
				"3"		=>	"17",
			);
		}
		if ($word == 'Ｏ'){
			$Tags = array(
				"1"		=>	"16",
				"2"		=>	"17",
				"3"		=>	"18",
				"4"		=>	"19",
				"5"		=>	"20",
				"6"		=>	"21",
				"7"		=>	"22",
				"8"		=>	"23",
			);		}
		if ($word == 'Ｐ'){
			$Tags = array(
				"1"		=>	"23",
				"2"		=>	"24",
				"3"		=>	"25",
				"4"		=>	"26",
			);		}
		if ($word == 'Ｙ'){
			$Tags = array(
				"1"		=>	"17",
				"2"		=>	"18",
				"3"		=>	"19",
				"4"		=>	"20",
				"5"		=>	"21",
			);		}
		if ($word == 'Ｚ'){
			$Tags = array(
				"1"		=>	"14",
				"2"		=>	"15",
			);		}

		return $Tags;
	}


	//---------------
	//よく使う駅候補返却
	//---------------
	function getUseLineTags(){
			$Tags = array(
				"1"		=>	"Osaka-Namba―Kintetsu-Nagoya",
				"2"		=>	"Osaka-Uehommachi―Yamato-Yagi",
				"3"		=>	"Osaka-Uehommachi―Nabari",
				"4"		=>	"Osaka-Abenobashi―Kashiharajingu-mae",
				"5"		=>	"Kyoto―Yamato-Saidaiji",
				"6"		=>	"Kintetsu-Nagoya―Kintetsu-Yokkaichi",
				"7"		=>	"Kintetsu-Nagoya―Tsu",
				"8"		=>	"Osaka-Uehommachi―Kintetsu-Nara",
				"9"		=>	"Osaka-Uehommachi―Kashikojima",
				"10"	=>	"Osaka-Abenobashi―Yoshino",
				"11"	=>	"Kyoto―Kintetsu-Nara",
				"12"	=>	"Kyoto―Yoshino",
				"13"	=>	"Kintetsu-Nagoya―Kashikojima",
			);

		return $Tags;
	}




?>




