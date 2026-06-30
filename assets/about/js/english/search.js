
	 $(function() {
		// window onload処理
		$(window).load(function(){
			// 現在の日付
			var date = new Date();
			var now_day = date.getDate();
			if (date.getHours() < 10){
				var now_hour="0" + date.getHours();
			}else{
				var now_hour = date.getHours();
			}
			if (date.getMinutes() < 10){
				var now_min="0" + date.getMinutes();
			}else{
				var now_min = date.getMinutes();
			}
			//日時セット
			//日
			$('#d').empty();
			$('#d').append($('<option>').val('-').html('Day'));
			for (i=1; i<=31;i++) {
				// プルダウン作成
				if (i < 10){
					i="0" + i;
				}
				if (i == now_day){
					$('#d').append($('<option selected>').val(i).html(i));
				}else{
					$('#d').append($('<option>').val(i).html(i));
				}
			}
			// 月を英語表記にする
			var mNames = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
			var mmonth = mNames[date.getMonth()];
			if ((date.getMonth()+1) == 12) {
				var mmonth2 = mNames['0'];
			}else{
				var mmonth2 = mNames[date.getMonth()+1];
			}
			if (date.getMonth() < 9){
				var month="0" + (date.getMonth()+1);

				if ((date.getMonth()+2) < 10){
					var month2="0" + (date.getMonth()+2);
				}else{
					if ((date.getMonth()+2) == 13) {
						var month2 = '01';
					}else{
						var month2 = (date.getMonth()+2);
					}
				}
			}else {
				var month = (date.getMonth() + 1);
				if ((date.getMonth() + 2) == 13) {
					var month2 = '01';
				} else {
					var month2 = (date.getMonth() + 2);
				}
			}


			var year = mmonth + '/' + date.getFullYear();
			if (month2 == '01'){
				var fullyear = date.getFullYear() + 1;
				var year2 = mmonth2 + '/' + fullyear;
			}else{
				var year2 = mmonth2 + '/' + date.getFullYear();
			}

			var year3 = new String();
			var year4 = new String();
			year3 += date.getFullYear();
			year3 += month;
			if (month2 == '01') {
				var fullyear2 = date.getFullYear() + 1;
				year4 += fullyear2;
				year4 += month2;
			}else{
				year4 += date.getFullYear();
				year4 += month2;
			}

			$('#No').empty();
			$('#No').append($('<option>').val('-').html('Month/Year'));
			$('#No').append($('<option selected>').val(year3).html(year));
			$('#No').append($('<option>').val(year4).html(year2));
			// 時間
			$('#hour').empty();
			$('#hour').append($('<option>').val('-').html(''));
			for (i=0; i<=23;i++) {
				// プルダウン作成
				if (i < 10){
					i="0" + i;
				}
				if (i == now_hour){
					$('#hour').append($('<option selected>').val(i).html(i));
				}else{
			 		$('#hour').append($('<option>').val(i).html(i));
				}
			}
			// 分
			$('#min').empty();
			$('#min').append($('<option>').val('-').html(''));
			for (i=0; i<=59;i++) {
				// プルダウン作成
				if (i < 10){
					i="0" + i;
				}
				if (i == now_min){
					$('#min').append($('<option selected>').val(i).html(i));
				}else{
					$('#min').append($('<option>').val(i).html(i));
				}
			}
		});
		$("#ekimei").autocomplete({
		source: function(req, resp){
			$.ajax({
			 url: "ekimei.php",
			 type: "POST",
			 cache: false,
			 dataType: "json",
			 data: {
			 param1: req.term
			 },
			 success: function(o){
			 	resp(o);
			 },
			 error: function(xhr, ts, err){
			 	resp(['']);
			 }
			 });
			response(filteredArray);
		}}).autocomplete('option', 'minLength', 1);
		$("#gesha").autocomplete({
		source: function(req, resp){
			$.ajax({
			 url: "ekimei.php",
			 type: "POST",
			 cache: false,
			 dataType: "json",
			 data: {
			 param1: req.term
			 },
			 success: function(o){
			 	resp(o);
			 },
			 error: function(xhr, ts, err){
			 	resp(['']);
			 }
			 });
			response(filteredArray);
		}}).autocomplete('option', 'minLength', 1);
		// 乗車駅路線記号セレクトボックスチェンジ
		$('#online').on('change', function () {
			var online = $('#online').val();
			if (online == '-'){
				$('#onNo').empty();
				$('#onNo').append($('<option>').val('-').html('No.'));
			}else{
				$.ajax({
					url: "rosen.php",
					type: "POST",
					data: {
						"flg": "1",
						"line": online
					},
					dataType: 'json'
				})
				.done(function(data) {
					if(data.status_code == 200){
						if(data.results.length > 0){
							$('#onNo').empty();
							$('#onNo').append($('<option>').val('-').html('No.'));
							for (i=0; i<data.results.length;i++) {
								// プルダウン作成
								$('#onNo').append($('<option>').val(data.results[i]).html(data.results[i]));
							}
						}
					}
				})
				.fail(function(data) {
					console.log(data);
				});
			}
		});
		// 下車駅路線記号セレクトボックスチェンジ
		$('#offline').on('change', function () {
			var offline = $('#offline').val();
			if (offline == '-'){
				$('#offNo').empty();
				$('#offNo').append($('<option>').val('-').html('No.'));
			}else{
				$.ajax({
					url: "rosen.php",
					type: "POST",
					data: {
						"flg": "1",
						"line": offline
					},
					dataType: 'json'
				})
				.done(function(data) {
					if(data.status_code == 200){
						if(data.results.length > 0){
							$('#offNo').empty();
							$('#offNo').append($('<option>').val('-').html('No.'));
							for (i=0; i<data.results.length;i++) {
								// プルダウン作成
								$('#offNo').append($('<option>').val(data.results[i]).html(data.results[i]));
							}
						}
					}
				})
				.fail(function(data) {
					console.log(data);
				});
			}
		});
		// 乗車駅路線番号セレクトボックスチェンジ
		$('#onNo').on('change', function () {
			var onNo = $('#onNo').val();
			var online = $('#online').val();
			$.ajax({
				url: "rosen.php",
				type: "POST",
				data: {
					"flg": "2",
					"No": onNo,
					"line": online
				},
				dataType: 'json'
			})
			.done(function(data) {
				if(data.status_code == 200){
					$('#ekimei').val(data.ekimei);
				}
			})
			.fail(function(data) {
				console.log(data);
			});
		});
		// 下車駅路線番号セレクトボックスチェンジ
		$('#offNo').on('change', function () {
			var offNo = $('#offNo').val();
			var offline = $('#offline').val();
			$.ajax({
				url: "rosen.php",
				type: "POST",
				data: {
					"flg": "2",
					"No": offNo,
					"line": offline
				},
				dataType: 'json'
			})
			.done(function(data) {
				if(data.status_code == 200){
					$('#gesha').val(data.ekimei);
				}
			})
			.fail(function(data) {
				console.log(data);
			});
		});
		// よく使う駅セレクトボックスチェンジ
		$('#useline').on('change', function () {
			var useline = $('#useline').val();
			$.ajax({
				url: "rosen.php",
				type: "POST",
				data: {
					"flg": "3",
					"line": useline
				},
				dataType: 'json'
			})
			.done(function(data) {
				if(data.status_code == 200){
					$('#ekimei').val(data.ekimei);
					$('#gesha').val(data.gesha);
				}
			})
			.fail(function(data) {
				console.log(data);
			});
		});
		// 次へボタン押下
		$("#btnSerch").click(function(){
			// 日付チェック
			if(kensaku()){
				// 駅名エンコード
				//var ekimei = encodeURIComponent($('#ekimei').val());
				//var gesha = encodeURIComponent($('#gesha').val());
				var ekimei = $('#ekimei').val();
				var gesha = $('#gesha').val();
				$('#sf').val(ekimei);
				$('#st').val(gesha);
				// 日時セット
				var date = $('#No').val() + $('#d').val();
				var time = $('#hour').val() + $('#min').val();
				$('#date').val(date);
				$('#time').val(time);
				// input項目チェック
				$("input").each(function() {
					var check_id = this.id;
					check_id = '#' + check_id;
					var str = $(check_id).val();
					// XSSチェック
					if (str.match(/[&<>"\']/)){
						exit;
					}
					// 半角英数字、記号チェック
					//if (!str.match(/^[+-z]+$/)){
					//	exit;
					//}
					//
				});
				// セレクトボックスチェック
				$("select").each(function() {
					var check_id2 = this.id;
					check_id2 = '#' + check_id2;
					var str2 = $(check_id2).val();
					// XSSチェック
					if (str2.match(/[&<>"\']/)){
						exit;
					}
					//
				});
				// submit
				$('#myFORM').submit();
			}else{
				year = new String( $('#No').val().substring(0,4) );
				month = new String( $('#No').val().substring(4,6) );
				day = new String( $('#d').val() );

				var mNames = ['', 'Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
				var mmonth = mNames[Number(month)];
				alert("Entry error\nThe specified date ("+day+'/'+mmonth+'/'+year+") does not exist.");
			}
		});
	 	function kensaku() {
			var day = $('#d').val();
			var year = $('#No').val();
			// 日付チェック
			if(day_chk(day, year) == false)
			{
				return false;
			}
			return true;
		}
		function day_chk(day, year_org){
			 List = new Array(31,28,31,30,31,30,31,31,30,31,30,31);
				var day,month,year;
				day = day;
				day = day * 10;
				day = day / 10;
				year = new String( year_org.substring(0,4) );
				month = new String( year_org.substring(4,6) );
				month = month * 10;
				month = month / 10;
			 if((month == 2) && ((year % 4 == 0) && ((year % 100 != 0) || (year % 400 == 0)))) {
			 List[1]++;
			 }
			 if( day > List[month -1] || day == 0) {
					return false;
			 }else{
					return true;
				}
		}
		// 駅名入れ替え
		$("#btnChange").click(function(){
			var ekimei = $('#ekimei').val();
			var gesha = $('#gesha').val();
			$('#ekimei').val(gesha);
			$('#gesha').val(ekimei);
		});
		// 入力内容クリア
		$("#btnClear").click(function(){
			// 駅名
			$('#ekimei').val('');
			$('#gesha').val('');
			// 駅番号
			$('#online').val('-');
			$('#offline').val('-');
			$('#onNo').empty();
			$('#onNo').append($('<option>').val('-').html('No.'));
			$('#offNo').empty();
			$('#offNo').append($('<option>').val('-').html('No.'));
			// よく使う区間
			$('#useline').val('-');
		});
	 });
	 $(window).load(function() {
			 // iPhone/iPad/iPod、Androidの場合は振り分けを判断
			if ( navigator.userAgent.indexOf('iPhone') > 0
			|| navigator.userAgent.indexOf('iPod') > 0
			|| (navigator.userAgent.indexOf('Android') > 0 && navigator.userAgent.indexOf('Mobile') > 0) ) {
				$("#myFORM").attr("action", "https://eki.kintetsu.co.jp/english/sp/N2");
				$("#lnk_rosenzu").attr("href","https://eki.kintetsu.co.jp/english/sp/N1");
			}
	 });
