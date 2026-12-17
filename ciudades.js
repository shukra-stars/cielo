/* Ciudades de hoy: nombre, país, latitud, longitud, huso y miles de habitantes. Nombres, coordenadas y población: Wikidata (CC0), 16 de diciembre de 2026.
   Huso: la ciudad de referencia más cercana dentro del país en la tabla de IANA; Estados Unidos y Chile, por zonas. Puede fallar cerca de un límite. */
window.CIUDADES={husos:['Africa/Abidjan','Africa/Accra','Africa/Addis_Ababa','Africa/Algiers','Africa/Asmara','Africa/Bamako','Africa/Bangui','Africa/Banjul','Africa/Bissau','Africa/Blantyre','Africa/Brazzaville','Africa/Bujumbura','Africa/Cairo','Africa/Casablanca','Africa/Conakry','Africa/Dakar','Africa/Dar_es_Salaam','Africa/Djibouti','Africa/Douala','Africa/Freetown','Africa/Gaborone','Africa/Harare','Africa/Johannesburg','Africa/Juba','Africa/Kampala','Africa/Khartoum','Africa/Kigali','Africa/Kinshasa','Africa/Lagos','Africa/Libreville','Africa/Lome','Africa/Luanda','Africa/Lubumbashi','Africa/Lusaka','Africa/Malabo','Africa/Maputo','Africa/Maseru','Africa/Mbabane','Africa/Mogadishu','Africa/Monrovia','Africa/Nairobi','Africa/Ndjamena','Africa/Niamey','Africa/Nouakchott','Africa/Ouagadougou','Africa/Porto-Novo','Africa/Sao_Tome','Africa/Tripoli','Africa/Tunis','Africa/Windhoek','America/Anchorage','America/Anguilla','America/Antigua','America/Araguaina','America/Argentina/Buenos_Aires','America/Argentina/Catamarca','America/Argentina/Cordoba','America/Argentina/Jujuy','America/Argentina/La_Rioja','America/Argentina/Mendoza','America/Argentina/Rio_Gallegos','America/Argentina/Salta','America/Argentina/San_Juan','America/Argentina/San_Luis','America/Argentina/Tucuman','America/Argentina/Ushuaia','America/Aruba','America/Asuncion','America/Atikokan','America/Bahia','America/Bahia_Banderas','America/Barbados','America/Belem','America/Belize','America/Boa_Vista','America/Bogota','America/Boise','America/Campo_Grande','America/Cancun','America/Caracas','America/Cayenne','America/Cayman','America/Chicago','America/Chihuahua','America/Ciudad_Juarez','America/Costa_Rica','America/Coyhaique','America/Creston','America/Cuiaba','America/Curacao','America/Dawson_Creek','America/Denver','America/Detroit','America/Dominica','America/Edmonton','America/El_Salvador','America/Fortaleza','America/Grand_Turk','America/Grenada','America/Guadeloupe','America/Guatemala','America/Guayaquil','America/Guyana','America/Halifax','America/Havana','America/Hermosillo','America/Indiana/Indianapolis','America/Jamaica','America/Kentucky/Louisville','America/La_Paz','America/Lima','America/Los_Angeles','America/Lower_Princes','America/Maceio','America/Managua','America/Manaus','America/Marigot','America/Martinique','America/Matamoros','America/Mazatlan','America/Merida','America/Mexico_City','America/Miquelon','America/Moncton','America/Monterrey','America/Montevideo','America/Montserrat','America/Nassau','America/New_York','America/Nuuk','America/Ojinaga','America/Panama','America/Paramaribo','America/Phoenix','America/Port-au-Prince','America/Port_of_Spain','America/Porto_Velho','America/Punta_Arenas','America/Recife','America/Regina','America/Rio_Branco','America/Santarem','America/Santiago','America/Santo_Domingo','America/Sao_Paulo','America/St_Barthelemy','America/St_Johns','America/St_Kitts','America/St_Lucia','America/St_Thomas','America/St_Vincent','America/Swift_Current','America/Tegucigalpa','America/Tijuana','America/Toronto','America/Tortola','America/Vancouver','America/Winnipeg','Asia/Aden','Asia/Almaty','Asia/Amman','Asia/Aqtau','Asia/Aqtobe','Asia/Ashgabat','Asia/Atyrau','Asia/Baghdad','Asia/Bahrain','Asia/Baku','Asia/Bangkok','Asia/Barnaul','Asia/Beirut','Asia/Bishkek','Asia/Brunei','Asia/Chita','Asia/Colombo','Asia/Damascus','Asia/Dhaka','Asia/Dili','Asia/Dubai','Asia/Dushanbe','Asia/Gaza','Asia/Hebron','Asia/Ho_Chi_Minh','Asia/Irkutsk','Asia/Jakarta','Asia/Jayapura','Asia/Jerusalem','Asia/Kabul','Asia/Karachi','Asia/Kathmandu','Asia/Kolkata','Asia/Krasnoyarsk','Asia/Kuala_Lumpur','Asia/Kuching','Asia/Kuwait','Asia/Makassar','Asia/Manila','Asia/Muscat','Asia/Nicosia','Asia/Novosibirsk','Asia/Omsk','Asia/Oral','Asia/Phnom_Penh','Asia/Pontianak','Asia/Pyongyang','Asia/Qatar','Asia/Qostanay','Asia/Qyzylorda','Asia/Riyadh','Asia/Sakhalin','Asia/Samarkand','Asia/Seoul','Asia/Shanghai','Asia/Singapore','Asia/Taipei','Asia/Tashkent','Asia/Tbilisi','Asia/Tehran','Asia/Thimphu','Asia/Tokyo','Asia/Tomsk','Asia/Ulaanbaatar','Asia/Vientiane','Asia/Vladivostok','Asia/Yangon','Asia/Yekaterinburg','Asia/Yerevan','Atlantic/Azores','Atlantic/Bermuda','Atlantic/Canary','Atlantic/Cape_Verde','Atlantic/Faroe','Atlantic/Madeira','Atlantic/Reykjavik','Atlantic/South_Georgia','Atlantic/St_Helena','Atlantic/Stanley','Australia/Adelaide','Australia/Brisbane','Australia/Darwin','Australia/Hobart','Australia/Lindeman','Australia/Melbourne','Australia/Perth','Australia/Sydney','Europe/Amsterdam','Europe/Andorra','Europe/Astrakhan','Europe/Athens','Europe/Belgrade','Europe/Berlin','Europe/Bratislava','Europe/Brussels','Europe/Bucharest','Europe/Budapest','Europe/Busingen','Europe/Chisinau','Europe/Copenhagen','Europe/Dublin','Europe/Gibraltar','Europe/Guernsey','Europe/Helsinki','Europe/Isle_of_Man','Europe/Istanbul','Europe/Jersey','Europe/Kaliningrad','Europe/Kirov','Europe/Kyiv','Europe/Lisbon','Europe/Ljubljana','Europe/London','Europe/Luxembourg','Europe/Madrid','Europe/Malta','Europe/Mariehamn','Europe/Minsk','Europe/Monaco','Europe/Moscow','Europe/Oslo','Europe/Paris','Europe/Podgorica','Europe/Prague','Europe/Riga','Europe/Rome','Europe/Samara','Europe/San_Marino','Europe/Sarajevo','Europe/Saratov','Europe/Simferopol','Europe/Skopje','Europe/Sofia','Europe/Stockholm','Europe/Tallinn','Europe/Tirane','Europe/Ulyanovsk','Europe/Vaduz','Europe/Vatican','Europe/Vienna','Europe/Vilnius','Europe/Volgograd','Europe/Warsaw','Europe/Zagreb','Europe/Zurich','Indian/Antananarivo','Indian/Chagos','Indian/Christmas','Indian/Cocos','Indian/Comoro','Indian/Kerguelen','Indian/Mahe','Indian/Maldives','Indian/Mauritius','Indian/Mayotte','Indian/Reunion','Pacific/Apia','Pacific/Auckland','Pacific/Chatham','Pacific/Easter','Pacific/Efate','Pacific/Fiji','Pacific/Funafuti','Pacific/Guadalcanal','Pacific/Guam','Pacific/Honolulu','Pacific/Majuro','Pacific/Nauru','Pacific/Niue','Pacific/Norfolk','Pacific/Noumea','Pacific/Pago_Pago','Pacific/Palau','Pacific/Pitcairn','Pacific/Pohnpei','Pacific/Port_Moresby','Pacific/Rarotonga','Pacific/Tahiti','Pacific/Tarawa','Pacific/Tongatapu','Pacific/Wallis'],filas:`Chongqing|CN|29.55|106.51|212|32054
Delhi|IN|28.67|77.22|190|26495
Shanghái|CN|31.23|121.47|212|24871
Pekín|CN|39.90|116.41|212|21893
Chengdu|CN|30.66|104.06|212|20938
Cantón|CN|23.13|113.26|212|18677
Shenzhen|CN|22.55|114.05|212|17494
Daca|BD|23.73|90.39|176|16800
Estambul|TR|41.01|28.96|263|15656
Bombay (Mumbai)|IN|19.08|72.88|190|15414
Lagos|NG|6.46|3.39|28|15070
Karachi|PK|24.86|67.01|188|14910
Kinsasa|CD|-4.32|15.31|27|14566
Tokio|JP|35.69|139.69|219|14265
Ciudad Ho Chi Minh|VN|10.78|106.70|182|14003
Tianjin|CN|39.15|117.21|212|13866
Moscú|RU|55.75|37.62|277|13274
Xi'an|CN|34.26|108.94|212|12953
Suzhou|CN|31.30|120.62|212|12748
Zhengzhou|CN|34.75|113.66|212|12601
Bangalore|IN|12.98|77.59|190|12327
Wuhan|CN|30.59|114.30|212|12327
Hangzhou|CN|30.25|120.17|212|11936
Baoding|CN|38.87|115.48|212|11544
São Paulo|BR|-23.55|-46.63|144|11452
Yakarta|ID|-6.18|106.83|184|11135
Lahore|PK|31.55|74.34|188|11126
Linyi|CN|35.10|118.35|212|11018
Shijiazhuang|CN|38.04|114.51|212|10640
Dongguan|CN|23.05|113.75|212|10467
Qingdao|CN|36.12|120.40|212|10072
Changsha|CN|28.20|112.97|212|10048
Harbin|CN|45.75|126.63|212|10010
Lima|PE|-12.06|-77.04|110|9944
El Cairo|EG|30.04|31.24|12|9802
Nanyang|CN|33.00|112.53|212|9713
Seúl|KR|37.56|126.99|211|9668
Wenzhou|CN|28.00|120.66|212|9573
Foshan|CN|23.03|113.11|212|9499
Handan|CN|36.61|114.49|212|9414
Ningbo|CN|29.88|121.55|212|9404
Weifang|CN|36.72|119.10|212|9387
Hefei|CN|31.86|117.28|212|9370
Nankín|CN|32.06|118.78|212|9315
Ciudad de México|MX|19.35|-99.14|121|9210
Jinan|CN|36.67|116.98|212|9202
Hyderabad|IN|17.36|78.47|190|9191
Xuzhou|CN|34.26|117.19|212|9084
Shenyang|CN|41.80|123.43|212|9070
Changchun|CN|43.88|125.32|212|9067
Zhoukou|CN|33.63|114.64|212|9026
Kuala Lumpur|MY|3.15|101.70|192|9000
Ganzhou|CN|25.83|114.93|212|8970
Nueva York|US|40.71|-74.01|128|8804
Londres|GB|51.51|-0.13|270|8800
Heze|CN|35.23|115.43|212|8796
Quanzhou|CN|24.91|118.59|212|8782
Nanning|CN|22.82|108.32|212|8742
Hanói|VN|21.02|105.84|182|8718
Teherán|IR|35.69|51.39|217|8694
Kunming|CN|25.04|102.71|212|8460
Jining|CN|35.40|116.57|212|8358
Fuzhou|CN|26.08|119.29|212|8291
Fuyang|CN|32.90|115.80|212|8200
Bagdad|IQ|33.32|44.37|165|8127
Veracruz|MX|19.19|-96.15|121|8063
Bogotá|CO|4.61|-74.08|75|8035
Shangqiu|CN|34.43|115.65|212|7817
Nantong|CN|31.98|120.89|212|7727
Tangshan|CN|39.63|118.17|212|7718
Ahmedabad|IN|23.02|72.58|190|7645
Wuxi|CN|31.57|120.28|212|7462
Dalian|CN|38.90|121.60|212|7451
Hong Kong|CN|22.28|114.16|212|7413
Cangzhou|CN|38.30|116.85|212|7301
Xingtai|CN|37.07|114.48|212|7111
Yantai|CN|37.46|121.45|212|7102
Luoyang|CN|34.66|112.42|212|7057
Jinhua|CN|29.10|119.65|212|7051
Riad|SA|24.64|46.72|208|7009
Zhumadian|CN|32.98|114.03|212|7008
Zhanjiang|CN|21.20|110.40|212|6981
Bijie|CN|27.30|105.29|212|6900
Rangún|MM|16.80|96.16|224|6874
Yancheng|CN|33.35|120.16|212|6710
Hengyang|CN|26.90|112.59|212|6645
Taizhou|CN|28.66|121.42|212|6623
Zunyi|CN|27.70|106.93|212|6607
Chennai|IN|13.08|80.28|190|6599
Shaoyang|CN|27.24|111.47|212|6564
Shangrao|CN|28.44|117.96|212|6491
Huanggang|CN|30.45|114.88|212|6333
Santiago de Chile|CL|-33.44|-70.65|142|6258
Nanchang|CN|28.68|115.89|212|6255
Xinxiang|CN|35.30|113.89|212|6252
Xinyang|CN|32.13|114.07|212|6234
Río de Janeiro|BR|-22.91|-43.21|144|6211
Pune|IN|18.52|73.86|190|6200
Maoming|CN|21.66|110.92|212|6174
Huizhou|CN|23.11|114.42|212|6043
Guiyang|CN|26.58|106.71|212|5987
Allahabad|IN|25.45|81.85|190|5954
Liaocheng|CN|36.45|115.98|212|5952
Surat|IN|21.20|72.84|190|5935
Singapur|SG|1.30|103.80|213|5866
Yulin|CN|22.63|110.15|212|5850
Changde|CN|29.04|111.68|212|5827
Ankara|TR|39.94|32.84|263|5803
Yueyang|CN|29.36|113.12|212|5797
Qujing|CN|25.51|103.80|212|5766
regencia de Bógor|ID|-6.48|106.82|184|5715
Adís Abeba|ET|9.04|38.75|2|5704
Pudong|CN|31.22|121.54|212|5682
Xiangyang|CN|32.07|112.15|212|5680
Bangkok|TH|13.75|100.52|168|5677
San Petersburgo|RU|59.95|30.32|277|5653
Abiyán|CI|5.34|-4.03|0|5617
Dezhou|CN|37.45|116.31|212|5611
Nanchong|CN|30.80|106.08|212|5608
Jieyang|CN|23.55|116.36|212|5578
Jingzhou|CN|30.32|112.24|212|5570
Nairobi|KE|-1.29|36.82|40|5545
Shantou|CN|23.35|116.68|212|5502
Anyang|CN|36.10|114.35|212|5478
Tai'an|CN|36.20|117.08|212|5472
Dazhou|CN|31.22|107.49|212|5468
Langfang|CN|39.52|116.70|212|5464
Sídney|AU|-33.87|151.21|244|5450
Suihua|CN|46.64|126.98|212|5418
Jiaxing|CN|30.75|120.75|212|5401
Qiqihar|CN|47.34|123.95|212|5367
Alejandría|EG|31.20|29.89|12|5363
Melbourne|AU|-37.81|144.96|242|5351
Jartum|SD|15.60|32.53|25|5345
Kabul|AF|34.53|69.17|187|5333
Suzhou|CN|33.63|116.97|212|5324
Taiyuan|CN|37.87|112.54|212|5304
Yongzhou|CN|26.45|111.60|212|5290
Changzhou|CN|31.81|119.97|212|5278
Shaoxing|CN|30.00|120.58|212|5271
Xiamen|CN|24.48|118.08|212|5164
Yuncheng|CN|35.03|111.00|212|5135
Zhaotong|CN|27.33|103.71|212|5093
Guilin|CN|25.27|110.28|212|5086
Zhangzhou|CN|24.51|117.66|212|5054
Yichun|CN|27.80|114.38|212|5008
Bozhou|CN|33.86|115.77|212|4997
Pingdingshan|CN|33.73|113.30|212|4987
Suqian|CN|33.93|118.28|212|4986
Huaihua|CN|27.55|109.96|212|4980
Xiaogan|CN|30.93|113.91|212|4921
Yibin|CN|28.76|104.64|212|4887
Mianyang|CN|31.47|104.74|212|4868
Kaifeng|CN|34.80|114.34|212|4824
Johannesburgo|ZA|-26.20|28.04|22|4803
Jiangmen|CN|22.58|113.08|212|4798
Chenzhou|CN|25.80|113.03|212|4744
Dar es-Salaam|TZ|-6.82|39.28|16|4715
Zibo|CN|36.78|118.05|212|4704
Yeda|SA|21.53|39.16|208|4697
Weinan|CN|34.50|109.47|212|4689
Jiujiang|CN|29.70|116.00|212|4600
Lianyungang|CN|34.59|119.18|212|4599
Kanpur|IN|26.47|80.33|190|4581
Yangzhou|CN|32.39|119.44|212|4560
Taizhou|CN|32.48|119.90|212|4513
Calcuta (Kolkata)|IN|22.57|88.37|190|4497
Esmirna|TR|38.41|27.14|263|4493
Hengshui|CN|37.73|115.69|212|4472
Ji'an|CN|27.12|114.98|212|4469
Guiza|EG|29.99|31.21|12|4458
Đồng Nai|VN|11.11|107.18|182|4428
Zhongshan|CN|22.53|113.35|212|4418
Yiyang|CN|28.58|112.33|212|4414
Ciudad de Jilin|CN|43.85|126.56|212|4413
Guigang|CN|23.11|109.59|212|4409
Lu'an|CN|31.75|116.51|212|4394
Xuchang|CN|34.02|113.82|212|4380
Lanzhou|CN|36.06|103.83|212|4359
Kano|NG|12.00|8.59|28|4348
Zhangjiakou|CN|40.81|114.88|212|4345
Ulanhad|CN|42.26|118.88|212|4341
Luzhou|CN|28.89|105.44|212|4254
Bamako|ML|12.65|-7.99|5|4228
Anqing|CN|30.50|117.03|212|4165
Liuzhou|CN|24.33|109.43|212|4158
Guang'an|CN|30.47|106.63|212|4124
Zhaoqing|CN|23.05|112.47|212|4114
Urumqi|CN|43.82|87.61|212|4054
Nuevo Taipéi|TW|25.01|121.47|214|4046
Zhuzhou|CN|27.84|113.15|212|4021
Yichang|CN|30.71|111.28|212|4018
Amán|JO|31.95|35.93|160|4008
Chuzhou|CN|32.31|118.31|212|3987
Linfen|CN|36.08|111.51|212|3976
Qingyuan|CN|23.68|113.05|212|3969
Xianyang|CN|34.33|108.71|212|3960
Dubái|AE|25.27|55.31|178|3945
Loudi|CN|27.73|111.99|212|3932
Binzhou|CN|37.38|118.01|212|3929
Kumasi|GH|6.70|-1.62|1|3903
Los Ángeles|US|34.05|-118.24|111|3899
Deyang|CN|31.13|104.39|212|3877
Meizhou|CN|24.30|116.12|212|3873
Zaozhuang|CN|34.87|117.55|212|3856
Ciudad del Cabo|ZA|-33.93|18.42|22|3776
Puyang|CN|35.76|115.03|212|3772
Yokohama|JP|35.45|139.63|219|3758
Lüliang|CN|37.52|111.14|212|3727
Neijiang|CN|29.59|105.06|212|3703
Berlín|DE|52.52|13.38|250|3701
Baise|CN|23.90|106.62|212|3669
Bandung|ID|-7.02|107.53|184|3658
Wuhu|CN|31.33|118.36|212|3644
Yulin|CN|38.27|109.74|212|3625
Fuzhou|CN|27.98|116.36|212|3615
Jiaozuo|CN|35.23|113.23|212|3591
Tangerang|ID|-6.20|106.49|184|3585
Hechi|CN|24.69|108.08|212|3546
Bắc Ninh|VN|21.10|106.10|182|3509
Madrid|ES|40.42|-3.70|272|3507
Bekasi|ID|-6.37|107.17|184|3500
Port Harcourt|NG|4.77|7.02|28|3480
Chengde|CN|40.97|117.93|212|3473
Busan|KR|35.18|129.07|211|3453
Hohhot|CN|40.82|111.66|212|3446
Shiyan|CN|32.64|110.78|212|3398
Siping|CN|43.17|124.36|212|3385
Lucknow|IN|26.85|80.95|190|3382
Jinzhong|CN|37.69|112.74|212|3379
Ekurhuleni|ZA|-26.17|28.33|22|3379
Huzhou|CN|30.89|120.09|212|3368
Changzhi|CN|36.20|113.11|212|3335
Anshan|CN|41.11|122.99|212|3325
Baoji|CN|34.36|107.18|212|3322
Datong|CN|40.09|113.29|212|3318
Qinzhou|CN|21.95|108.62|212|3304
Tong'ren|CN|27.72|109.19|212|3298
Bengbu|CN|32.94|117.35|212|3296
Bazhong|CN|31.86|106.76|212|3283
Tshwane|ZA|-25.67|28.33|22|3275
Suining|CN|30.51|105.57|212|3253
Leshan|CN|29.59|103.76|212|3236
Casablanca|MA|33.60|-7.62|13|3216
Hanzhong|CN|33.08|107.03|212|3211
Putian|CN|25.44|119.01|212|3211
Zhenjiang|CN|32.21|119.46|212|3210
Cần Thơ|VN|10.15|105.50|182|3207
Faisalabad|PK|31.42|73.08|188|3204
Ningde|CN|26.66|119.52|212|3147
Tongliao|CN|43.62|122.26|212|3139
Qinhuangdao|CN|39.94|119.59|212|3137
Jinzhou|CN|41.11|121.13|212|3126
Santa Cruz de la Sierra|BO|-17.79|-63.20|109|3123
Buenos Aires|AR|-34.60|-58.38|54|3122
Vadodara|IN|22.30|73.20|190|3100
Ciudad Quezon|PH|14.65|121.05|196|3084
Jaipur|IN|26.91|75.82|190|3073
Xinzhou|CN|38.42|112.72|212|3068
Wuzhou|CN|23.48|111.32|212|3061
Incheon|KR|37.46|126.65|211|3049
Taichung|TW|24.14|120.68|214|3034
Huainan|CN|32.48|117.02|212|3034
Liupanshui|CN|26.59|104.83|212|3032
Surabaya|ID|-7.25|112.74|184|3009
Brasilia|BR|-15.79|-47.88|144|2997
Ciudad de Kuwait|KW|29.38|47.98|194|2989
Tianshui|CN|34.58|105.73|212|2985
Rizhao|CN|35.40|119.53|212|2968
Saná|YE|15.35|44.20|158|2957
Taskent|UZ|41.31|69.28|215|2956
Meishan|CN|30.06|103.84|212|2955
Kiev|UA|50.45|30.52|267|2952
Weihai|CN|37.50|122.10|212|2907
Daqing|CN|46.60|125.01|212|2905
Bursa|TR|40.19|29.08|263|2901
Jingmen|CN|31.04|112.21|212|2898
Mbuji-Mayi|CD|-6.13|23.60|32|2892
Haikou|CN|20.02|110.32|212|2873
Chaoyang|CN|41.58|120.45|212|2873
Xiangtan|CN|27.84|112.92|212|2865
Pionyang|KP|39.02|125.75|204|2863
Yinchuan|CN|38.48|106.22|212|2859
Shaoguan|CN|24.80|113.59|212|2855
Heyuan|CN|23.75|114.69|212|2838
San Luis Potosí|MX|22.15|-100.97|121|2822
Đà Nẵng|VN|16.07|108.21|182|2820
Omdurmán|SD|15.68|32.46|25|2805
Mudanjiang|CN|44.59|129.60|212|2799
Toronto|CA|43.67|-79.39|154|2794
Duala|CM|4.05|9.70|18|2768
Osaka|JP|34.69|135.50|219|2752
Songyuan|CN|45.14|124.81|212|2750
Chicago|US|41.88|-87.63|82|2746
Roma|IT|41.89|12.48|283|2744
Shanwei|CN|22.77|115.33|212|2738
Brooklyn|US|40.65|-73.95|128|2736
Longyan|CN|25.09|117.02|212|2724
Tieling|CN|42.28|123.84|212|2718
Baotou|CN|40.66|109.83|212|2709
Brisbane|AU|-27.47|153.03|238|2707
Dingxi|CN|35.58|104.63|212|2699
Damasco|SY|33.51|36.29|175|2685
Nanping|CN|26.64|118.17|212|2681
Zigong|CN|29.35|104.76|212|2679
Xianning|CN|29.83|114.33|212|2658
Guayaquil|EC|-2.19|-79.89|101|2650
Huludao|CN|40.71|120.84|212|2624
Yangjiang|CN|21.86|111.96|212|2603
Ziyang|CN|30.13|104.64|212|2594
Fortaleza|BR|-3.73|-38.53|96|2578
Malang|ID|-7.98|112.63|184|2577
Chaozhou|CN|23.67|116.63|212|2568
Ibadán|NG|7.38|3.91|28|2560
Jiamusi|CN|46.81|130.37|212|2552
Hulun Buir|CN|49.22|119.75|212|2549
Medellín|CO|6.25|-75.57|75|2529
Lishui|CN|28.45|119.92|212|2507
Xuancheng|CN|30.95|118.75|212|2500
Khatumo|SO|9.13|48.42|38|2500
Ankang|CN|32.69|109.02|212|2493
La Habana|CU|23.14|-82.36|104|2493
Luanda|AO|-8.81|13.23|31|2487
Sanming|CN|26.27|117.63|212|2486
Guangyuan|CN|32.44|105.84|212|2484
Huangshi|CN|30.20|115.03|212|2472
Cali|CO|3.44|-76.52|75|2471
Anshun|CN|26.25|105.93|212|2471
Xining|CN|36.62|101.78|212|2468
Lusaka|ZM|-15.42|28.28|33|2468
Uagadugú|BF|12.37|-1.53|44|2453
Dandong|CN|40.12|124.38|212|2445
Daegu|KR|35.87|128.60|211|2444
Taipéi|TW|25.04|121.56|214|2443
Yaundé|CM|3.86|11.52|18|2440
Zhuhai|CN|22.27|113.57|212|2440
Sukabumi|ID|-6.99|106.55|184|2437
Baoshan|CN|25.12|99.17|212|2431
Jember|ID|-8.17|113.70|195|2430
Yingkou|CN|40.67|122.23|212|2429
Antalya|TR|36.91|30.70|263|2426
Beirut|LB|33.89|35.51|170|2421
Salvador|BR|-12.98|-38.49|69|2418
Longnan|CN|33.53|105.35|212|2407
Nagpur|IN|21.15|79.08|190|2406
Queens|US|40.71|-73.83|128|2405
Pu'er|CN|22.78|100.97|212|2405
Yunfu|CN|22.92|112.04|212|2383
Ghaziabad|IN|28.67|77.42|190|2376
Luohe|CN|33.58|114.01|212|2367
Argel|DZ|36.78|3.06|3|2364
Taoyuan|TW|24.99|121.31|214|2357
Mogadiscio|SO|2.04|45.34|38|2331
Depok|ID|-6.41|106.82|184|2330
Nagoya|JP|35.18|136.91|219|2327
Belo Horizonte|BR|-19.93|-43.94|144|2316
Houston|US|29.76|-95.38|82|2305
Manaos|BR|-3.12|-60.02|115|2304
Bakú|AZ|40.37|49.84|167|2300
Yan'an|CN|36.60|109.49|212|2283
Quzhou|CN|28.95|118.88|212|2276
Lincang|CN|23.89|100.09|212|2258
Cianjur|ID|-6.82|107.14|184|2257
Yuxi|CN|24.35|102.54|212|2250
Caracas|VE|10.51|-66.91|79|2246
Laibin|CN|23.73|109.23|212|2234
Konya|TR|37.87|32.49|263|2232
Almaty|KZ|43.24|76.92|159|2229
Suizhou|CN|31.72|113.37|212|2221
Qingyang|CN|35.73|107.64|212|2211
Sidoarjo|ID|-7.45|112.72|184|2208
Santo Domingo|DO|18.46|-69.94|143|2202
Jincheng|CN|35.49|112.85|212|2195
Dongying|CN|37.45|118.47|212|2194
Lomé|TG|6.13|1.22|30|2188
Garut|ID|-7.20|107.89|184|2184
Maanshan|CN|31.69|118.51|212|2160
Ciudad de Ordos|CN|39.81|110.00|212|2154
Harare|ZW|-17.83|31.05|21|2150
Brazzaville|CG|-4.27|15.27|10|2146
Perth|AU|-31.96|115.86|243|2142
Nom Pen|KH|11.57|104.92|202|2129
Hải Phòng|VN|20.80|106.67|182|2124
Deli Serdang|ID|3.55|98.85|203|2115
Medan|ID|3.59|98.67|203|2109
París|FR|48.86|2.35|279|2104
Chongzuo|CN|22.42|107.37|212|2099
Rawalpindi|PK|33.60|73.07|188|2098
Hezhou|CN|24.42|111.55|212|2073
Pingliang|CN|35.54|106.68|212|2068
Cirebon|ID|-6.76|108.48|184|2055
Rajkot|IN|22.30|70.80|190|2043
Shangluo|CN|33.87|109.92|212|2041
Visakhapatnam|IN|17.69|83.29|190|2036
Sanmenxia|CN|34.77|111.19|212|2035
Baicheng|CN|45.61|122.83|212|2032
Viena|AT|48.21|16.37|297|2028
Gujranwala|PK|32.15|74.18|188|2027
Alepo|SY|36.20|37.16|175|2004
Puning|CN|23.30|116.16|212|1999
Minsk|BY|53.90|27.56|275|1995
Sanliurfa|TR|37.16|38.79|263|1986
Binhai|CN|39.00|117.71|212|1974
Kananga|CD|-5.90|22.42|27|1972
Huaibei|CN|33.96|116.79|212|1970
Peshawar|PK|34.01|71.57|188|1970
Tijuana|MX|32.54|-117.04|153|1965
Isfahán|IR|32.65|51.67|217|1961
Sapporo|JP|43.06|141.35|219|1959
Irbid|JO|32.56|35.85|160|1912
Manila|PH|14.60|120.98|196|1903
Karawang|ID|-6.31|107.30|184|1898
Montreal|CA|45.50|-73.59|154|1895
Thane|IN|19.18|72.96|190|1887
Tainan|TW|22.99|120.19|214|1875
Multan|PK|30.20|71.47|188|1872
Hamburgo|DE|53.55|10.00|250|1869
Varsovia|PL|52.23|21.01|300|1862
Jixi|CN|45.29|130.96|212|1862
Fushun|CN|41.87|123.89|212|1861
Liaoyang|CN|41.26|123.18|212|1859
Beihai|CN|21.47|109.10|212|1853
Dávao|PH|7.07|125.61|196|1849
La Matanza|AR|-34.72|-58.63|54|1841
Brebes|ID|-7.05|108.90|184|1836
Indramayu|ID|-6.33|108.32|184|1831
Fuxin|CN|42.01|121.65|212|1819
Wuwei|CN|37.93|102.63|212|1815
Pingxiang|CN|27.63|113.85|212|1805
Cilacap|ID|-7.73|109.00|184|1800
Bhopal|IN|23.26|77.41|190|1798
Mosul|IQ|36.34|43.13|165|1792
Lubumbashi|CD|-11.66|27.48|32|1786
Acra|GH|5.56|-0.20|1|1782
Ciudad de Benín|NG|6.32|5.61|28|1780
Curitiba|BR|-25.43|-49.27|144|1774
Adana|TR|36.99|35.33|263|1766
Quito|EC|-0.22|-78.51|101|1763
Monrovia|LR|6.31|-10.80|39|1761
Garua|CM|9.30|13.40|18|1750
Kigali|RW|-1.95|30.11|26|1746
Hyderabad|PK|25.38|68.37|188|1733
Diyarbakır|TR|37.91|40.24|263|1732
Barcelona|ES|41.38|2.18|272|1717
Bucarest|RO|44.41|26.10|253|1717
Shuozhou|CN|39.34|112.43|212|1715
Caloocan|PH|14.65|120.97|196|1713
Bandung Occidental|ID|-6.84|107.51|184|1710
Benxi|CN|41.29|123.76|212|1710
Baiyin|CN|36.54|104.18|212|1709
Banyumas|ID|-7.42|109.23|184|1707
Ulanqab|CN|40.99|113.12|212|1706
Manhattan|US|40.73|-73.99|128|1694
Abuya|NG|9.06|7.49|28|1693
Patna|IN|25.61|85.14|190|1684
Gaziantep|TR|37.06|37.38|263|1681
Kampala|UG|0.31|32.58|24|1681
Budapest|HU|47.50|19.04|254|1676
Heihe|CN|50.25|127.49|212|1674
Bayannur|CN|40.76|107.41|212|1670
Conakri|GN|9.51|-13.71|14|1668
Tangerang del Sur|ID|-6.29|106.72|184|1645
Tasikmalaya|ID|-7.37|108.10|184|1641
Masvingo|ZW|-20.07|30.83|21|1639
Novosibirsk|RU|55.03|82.92|199|1637
Semarang|ID|-6.99|110.42|184|1621
Jingdezhen|CN|29.29|117.20|212|1619
Ludhiāna|IN|30.91|75.85|190|1619
Phoenix|US|33.45|-112.07|133|1608
Filadelfia|US|39.95|-75.16|128|1604
Fukuoka|JP|33.59|130.40|219|1603
Agra|IN|27.18|78.02|190|1586
León de Los Aldama|MX|21.12|-101.68|121|1580
Meerut|IN|28.98|77.71|190|1571
Abu Dhabi|AE|24.45|54.40|178|1570
Hebi|CN|35.75|114.29|212|1569
Madurai|IN|9.92|78.12|190|1561
Jamshedpur|IN|22.80|86.18|190|1558
Maracaibo|VE|10.63|-71.63|79|1552
Ciudad de Panamá|PA|8.97|-79.53|131|1540
Kawasaki|JP|35.53|139.70|219|1540
Subang|ID|-6.57|107.76|184|1538
Zhangjiajie|CN|29.13|110.48|212|1538
Palembang|ID|-2.98|104.76|184|1536
Kōbe|JP|34.69|135.20|219|1522
Rui'an|CN|27.78|120.65|212|1520
Guiping|CN|23.40|110.08|212|1511
Ya'an|CN|29.99|103.00|212|1507
Córdoba|AR|-31.42|-64.18|56|1505
Múnich|DE|48.14|11.57|255|1505
Ciudad Juárez|MX|31.67|-106.42|84|1502
New Cairo|EG|30.03|31.47|12|1500
Niamey|NE|13.52|2.12|42|1496
Gwangju|KR|35.17|126.92|211|1490
Recife|BR|-8.05|-34.88|138|1489
Nashik|IN|20.00|73.78|190|1486
Valencia|VE|10.17|-68.00|79|1484
Onitsha|NG|6.13|6.79|28|1483
Daejeon|KR|36.35|127.39|211|1475
El Bronx|US|40.85|-73.87|128|1473
Auckland|NZ|-36.85|174.77|315|1470
Ekaterimburgo|RU|56.84|60.61|225|1469
Kioto|JP|35.01|135.77|219|1464
Shuangyashan|CN|46.64|131.15|212|1463
Pemalang|ID|-7.03|109.40|184|1457
Lampung Central|ID|-4.87|105.27|184|1449
Nuakchot|MR|18.09|-15.98|43|1447
Dakar|SN|14.67|-17.43|15|1439
Goiânia|BR|-16.68|-49.26|77|1437
Metrópoli de Lyon|FR|45.76|4.85|279|1436
Guyuan|CN|36.01|106.28|212|1426
Mascate|OM|23.61|58.59|197|1421
Járkov|UA|49.99|36.23|267|1421
Pointe-Noire|CG|-4.80|11.85|10|1421
Wenling|CN|28.38|121.37|212|1416
Kebumen|ID|-7.63|109.57|184|1415
Grobogan|ID|-7.03|110.92|184|1412
Medina|SA|24.47|39.61|208|1412
Faridabad|IN|28.41|77.31|190|1405
Serang|ID|-6.15|106.00|184|1401
Praga|CZ|50.09|14.42|281|1398
Quảng Ninh|VN|21.25|107.33|182|1396
Ulán Bator|MN|47.92|106.91|221|1396
Panjin|CN|41.12|122.06|212|1392
Kayseri|TR|38.72|35.49|263|1390
Porto Alegre|BR|-30.03|-51.23|144|1389
Adelaida|AU|-34.93|138.60|237|1387
San Diego|US|32.72|-117.16|111|1387
Guadalajara|MX|20.68|-103.34|70|1386
Tegal|ID|-6.87|109.15|184|1385
Wuzhong|CN|37.99|106.19|212|1383
Samsun|TR|41.29|36.33|263|1368
Kisangani|CD|0.52|25.19|27|1366
Milán|IT|45.47|9.19|283|1363
Santiago de los Caballeros|DO|19.45|-70.70|143|1343
Macasar|ID|-5.13|119.41|195|1339
Tiflis|GE|41.72|44.79|216|1331
Huangshan|CN|29.71|118.32|212|1331
Kazán|RU|55.79|49.11|294|1330
Gaozhou|CN|21.91|110.85|212|1329
Barranquilla|CO|10.98|-74.80|75|1327
Basora|IQ|30.52|47.81|165|1327
Saitama|JP|35.86|139.65|219|1326
Guarulhos|BR|-23.47|-46.53|144|1325
Yangquan|CN|37.86|113.58|212|1319
Tongling|CN|30.95|117.81|212|1312
Taguig|PH|14.52|121.05|196|1308
Calgary|CA|51.05|-114.06|87|1307
Dallas|US|32.78|-96.81|82|1304
Stolichna obshtina|BG|42.69|23.31|290|1304
Belém|BR|-1.46|-48.50|72|1303
Montevideo|UY|-34.91|-56.19|125|1303
Nova Iguaçu|BR|-22.76|-43.45|144|1298
Trípoli|LY|32.89|13.19|47|1293
Lombok Oriental|ID|-8.65|116.53|195|1280
Tánger|MA|35.77|-5.80|13|1275
Antananarivo|MG|-18.91|47.52|303|1275
Klaten|ID|-7.68|110.62|184|1274
Soweto|ZA|-26.27|27.86|22|1272
Jabalpur|IN|23.17|79.93|190|1268
Ciudad de Krasnodar|RU|45.03|38.98|299|1263
Magelang|ID|-7.66|110.27|184|1262
Pati|ID|-6.77|111.10|184|1260
Lampung Meridional|ID|-5.56|105.55|184|1259
Zapopan|MX|20.72|-103.39|70|1258
Yongcheng|CN|33.93|116.45|212|1256
Yuyao|CN|30.04|121.15|212|1254
Lijiang|CN|26.88|100.22|212|1254
Balıkesir|TR|39.65|27.88|263|1251
Sarja|AE|25.34|55.41|178|1248
Huế|VN|16.46|107.59|182|1236
Lufeng|CN|22.95|115.64|212|1236
Suwon|KR|37.29|127.01|211|1234
Mandalay|MM|21.98|96.08|224|1226
Vasai-Virar|IN|19.47|72.80|190|1222
Panzhihua|CN|26.58|101.71|212|1214
Campinas|BR|-22.90|-47.06|144|1214
Sofía|BG|42.70|23.32|290|1213
Mombasa|KE|-4.05|39.67|40|1208
Xinyu|CN|27.80|114.92|212|1202
Zhangye|CN|38.94|100.46|212|1200
Benarés (Varanasi)|IN|25.32|83.01|190|1198
Nizhni Nóvgorod|RU|56.33|44.01|294|1198
Hiroshima|JP|34.39|132.46|219|1198
Chiang Mai|TH|18.79|98.98|168|1198
Belgrado|RS|44.82|20.46|249|1198
Maiduguri|NG|11.83|13.15|28|1197
Bátam|ID|1.13|104.05|203|1196
Majalengka|ID|-6.84|108.23|184|1194
Rosario|AR|-32.96|-60.64|54|1194
Shymkent|KZ|42.30|69.60|207|1192
Biskek|KG|42.87|74.57|171|1191
Doha|QA|25.29|51.53|205|1186
Ahvaz|IR|31.32|48.68|217|1185
Srinagar|IN|34.09|74.81|190|1181
Aurangabad|IN|19.88|75.32|190|1175
Fez|MA|34.04|-5.00|13|1168
Bandar Lampung|ID|-5.43|105.26|184|1167
Naipyidó|MM|19.75|96.11|224|1160
Aba|NG|5.12|7.37|28|1160
Amritsar|IN|31.63|74.88|190|1159
Zhoushan|CN|29.99|122.20|212|1158
Adén|YE|12.80|45.03|158|1154
Yingtan|CN|28.23|117.00|212|1154
Samara|RU|53.18|50.12|284|1154
Leiyang|CN|26.42|112.85|212|1152
Yichun|CN|47.72|128.89|212|1148
Rostov del Don|RU|47.22|39.71|299|1143
Monterrey|MX|25.68|-100.32|124|1143
Jepara|ID|-6.53|110.67|184|1141
Pandeglang|ID|-6.31|106.10|184|1139
Birmingham|GB|52.48|-1.90|270|1137
Lebak|ID|-6.65|106.22|184|1134
Maputo|MZ|-25.97|32.57|35|1133
Van|TR|38.50|43.42|263|1128
Ulsan|KR|35.55|129.32|211|1128
Quilamba Quiaxi|AO|-8.88|13.27|31|1121
Navi Mumbai|IN|19.03|73.01|190|1119
Guwahati|IN|26.18|91.75|190|1116
Kuningan|ID|-6.98|108.48|184|1112
Ereván|AM|40.18|44.51|226|1106
Lampung Oriental|ID|-5.10|105.68|184|1105
Biên Hòa|VN|10.95|106.82|182|1104
Maracay|VE|10.25|-67.60|79|1102
Omsk|RU|54.97|73.38|200|1101
Sumedang|ID|-6.85|107.92|184|1101
Demak|ID|-6.88|110.67|184|1099
Jiuquan|CN|39.74|98.50|212|1096
Krasnoyarsk|RU|56.01|92.87|191|1093
Yamena|TD|12.11|15.05|41|1092
Bangkalan|ID|-7.03|112.75|184|1087
Yongin|KR|37.24|127.20|211|1085
Mexicali|MX|32.64|-115.48|153|1080
Ezhou|CN|30.40|114.88|212|1079
Astaná|KZ|51.13|71.43|206|1078
Ranchi|IN|23.36|85.33|190|1073
Gwalior|IN|26.21|78.18|190|1069
Zhongwei|CN|37.51|105.19|212|1067
Bosaso|SO|11.28|49.18|38|1067
Sleman|ID|-7.68|110.32|184|1063
Goyang|KR|37.66|126.83|211|1062
Sendai|JP|38.27|140.87|219|1061
Barquisimeto|VE|10.07|-69.35|79|1059
Hegang|CN|47.31|130.28|212|1059
Tegucigalpa|HN|14.11|-87.20|152|1056
Chandigarh|IN|30.73|76.78|190|1055
Jerusalén|IL|31.78|35.23|186|1050
Vijayawada|IN|16.52|80.62|190|1048
Fangchenggang|CN|21.60|108.30|212|1046
Vorónezh|RU|51.67|39.21|277|1042
Wonogiri|ID|-7.92|111.00|184|1042
Mersin|TR|36.80|34.62|263|1041
Asahan|ID|3.00|99.17|203|1039
São Luís|BR|-2.53|-44.30|72|1038
Jodhpur|IN|26.29|73.03|190|1034
Matola|MZ|-25.97|32.47|35|1032
Ogbomosho|NG|8.13|4.25|28|1032
Asjabad|TM|37.95|58.38|163|1030
Enugu|NG|6.44|7.49|28|1029
Santo Domingo|CL|-33.63|-71.65|142|1029
Denizli|TR|37.78|29.10|263|1028
Lombok Central|ID|-8.70|116.27|195|1028
Perm|RU|58.01|56.25|225|1028
Langkat|ID|3.77|98.22|203|1027
Cacuaco|AO|-8.78|13.37|31|1026
Shubrā al-Khaymah|EG|30.13|31.24|12|1026
Colonia|DE|50.94|6.96|255|1026
Zamboanga|PH|6.90|122.08|196|1019
Lumajang|ID|-8.13|113.22|184|1018
Ottawa|CA|45.42|-75.69|154|1017
Islamabad|PK|33.70|73.04|188|1015
San José|US|37.30|-121.87|111|1013
Volgogrado|RU|48.71|44.51|299|1012
Edmonton|CA|53.53|-113.50|94|1011
Odesa|UA|46.48|30.73|288|1011
Raipur|IN|21.24|81.63|190|1010
Changwon|KR|35.23|128.68|211|1010
Arequipa|PE|-16.40|-71.54|110|1008
Hwaseong|KR|37.20|126.77|211|1004
Marrakech|MA|31.63|-7.98|13|1003
Kotah|IN|25.18|75.83|190|1002
Quetta|PK|30.20|67.02|188|1001
Bareilly|IN|28.36|79.42|190|1000
Ciudad de Guatemala|GT|14.64|-90.51|100|995
Lilongüe|MW|-13.99|33.77|9|989
Puerto Príncipe|HT|18.55|-72.34|134|987
Estocolmo|SE|59.33|18.07|291|985
Banjarnegara|ID|-7.40|109.76|184|984
Pekanbaru|ID|0.53|101.45|203|983
Bógor|ID|-6.60|106.80|184|982
Chiba|JP|35.61|140.11|219|975
Kirkuk|IQ|35.47|44.40|165|975
Ruzhou|CN|34.17|112.84|212|975
Boyolali|ID|-7.53|110.60|184|973
Dnipró|UA|48.47|35.04|288|969
Narayanganj|BD|23.62|90.50|176|968
Cebú|PH|10.29|123.90|196|965
Charlotte|US|35.23|-80.84|128|965
Asmara|ER|15.33|38.92|4|963
Campo Grande|BR|-20.44|-54.65|77|963
Austin|US|30.30|-97.73|82|962
Coimbatore|IN|11.00|76.96|190|960
Sragen|ID|-7.41|110.94|184|959
Maceió|BR|-9.67|-35.73|113|958
Danzhou|CN|19.50|109.58|212|954
Solapur|IN|17.67|75.90|190|952
Kendal|ID|-7.03|110.17|184|951
Freetown|SL|8.49|-13.24|19|951
Ponorogo|ID|-7.87|111.46|184|949
Santo Domingo Este|DO|18.49|-69.87|143|949
Seongnam|KR|37.44|127.14|211|949
Vientián|LA|17.98|102.63|222|948
Dusambé|TJ|38.57|68.79|179|948
Kermanshah|IR|34.32|47.07|217|947
Salé|MA|34.05|-6.82|13|945
Yingde|CN|24.19|113.40|212|941
Setagaya|JP|35.65|139.65|219|941
Kingston|JM|17.97|-76.79|107|938
Managua|NI|12.15|-86.27|114|937
Luoding|CN|22.76|111.57|212|937
Jartum Norte|SD|15.63|32.63|25|936
Kitakyūshū|JP|33.85|130.85|219|935
Aguascalientes|MX|21.88|-102.30|70|934
Purbalingga|ID|-7.28|109.35|184|929
Khulna|BD|22.82|89.55|176|929
Chihuahua|MX|28.64|-106.08|83|926
Ámsterdam|NL|52.37|4.88|245|921
Mysore|IN|12.31|76.65|190|921
Qitaihe|CN|45.77|131.01|212|920
Trujillo|PE|-8.11|-79.03|110|920
Fort Worth|US|32.76|-97.33|82|919
Tiruchirappalli|IN|10.83|78.69|190|917
Cartagena de Indias|CO|10.42|-75.53|75|915
Bantul|ID|-7.88|110.33|184|913
Pekalongan|ID|-6.88|109.67|184|911
Padang|ID|-0.96|100.36|184|909
Owerri|NG|5.48|7.03|28|908
Columbus|US|39.96|-83.00|128|906
Bobo-Dioulasso|BF|11.18|-4.28|44|904
Lubango|AO|-14.92|13.50|31|904
Dammam|SA|26.43|50.10|208|903
Nápoles|IT|40.84|14.25|283|902
Donetsk|UA|48.02|37.80|288|902
Libreville|GA|0.41|9.44|29|899
São Gonçalo|BR|-22.83|-43.05|144|897
Mérida|MX|20.97|-89.62|120|892
Zululand|ZA|-28.32|31.42|22|892
Bangui|CF|4.37|18.56|6|889
Abeokuta|NG|7.15|3.35|28|889
Cancún|MX|21.16|-86.82|78|889
Moradabad|IN|28.84|78.73|190|888
Indianápolis|US|39.77|-86.16|106|888
Duque de Caxias|BR|-22.79|-43.31|144|887
Marsella|FR|43.30|5.38|279|886
Tabuk|SA|28.40|36.58|208|886
Sukoharjo|ID|-7.68|110.83|184|885
El Alto|BO|-16.50|-68.16|109|885
Lampung del Norte|ID|-4.82|104.80|184|878
Solimania|IQ|35.55|45.43|165|878
Klang|MY|3.03|101.45|192|878
Jamnagar|IN|22.47|70.07|190|877
Gurugram|IN|28.47|77.03|190|877
Yangchun|CN|22.17|111.78|212|876
Ramadi|IQ|33.43|43.30|165|875
Aligarh|IN|27.88|78.08|190|874
San Francisco|US|37.77|-122.42|111|874
Barinas|VE|8.63|-70.22|79|874
Jalandhar|IN|31.33|75.58|190|874
Eskişehir|TR|39.78|30.52|263|871
Blora|ID|-7.07|111.38|184|869
Teresina|BR|-5.09|-42.82|96|868
Lhasa|CN|29.65|91.14|212|868
Ipoh|MY|4.60|101.07|192|867
Viana|AO|-8.91|13.37|31|866
Saltillo|MX|25.42|-100.99|124|864
Ikeja|NG|6.58|3.33|28|861
Karangayar|ID|-7.60|110.95|184|861
Turín|IT|45.08|7.68|283|856
Simalungun|ID|2.90|99.00|203|856
Hermosillo|MX|29.07|-110.96|105|856
Pásig|PH|14.56|121.08|196|853
Cheongju|KR|36.64|127.49|211|848
Akure|NG|7.25|5.20|28|848
Ilorin|NG|8.50|4.55|28|848
Erbil|IQ|36.19|44.01|165|846
Katmandú|NP|27.71|85.32|189|846
Wonosobo|ID|-7.36|109.93|184|846
Purwakarta|ID|-6.54|107.44|184|846
Huambo|AO|-12.77|15.74|31|844
Valencia|ES|39.47|-0.38|272|841
Sarátov|RU|51.53|46.03|287|838
Bhubaneshwar|IN|20.30|85.83|190|838
Tongchuan|CN|34.91|108.94|212|834
João Pessoa|BR|-7.12|-34.88|138|834
Samarinda|ID|-0.50|117.15|195|831
Sakai|JP|34.57|135.48|219|827
Trebisonda|TR|41.01|39.72|263|824
Cazenga|AO|-8.84|13.30|31|823
Jos|NG|9.93|8.88|28|822
Mira Bhayandar|IN|19.30|72.85|190|815
São Bernardo do Campo|BR|-23.69|-46.56|144|811
Culiacán|MX|24.79|-107.39|119|808
Buleleng|ID|-8.20|114.95|195|806
Cracovia|PL|50.06|19.94|300|804
Orán|DZ|35.70|-0.63|3|803
Kudus|ID|-6.80|110.87|184|802
Blantire|MW|-15.79|35.01|9|800
Palermo|CO|2.89|-75.43|75|800
Shigatse|CN|29.25|88.88|212|798
Johor Bahru|MY|1.46|103.76|192|798
Banyuasin|ID|-2.88|104.38|184|797
Bordeaux Métropole|FR|44.84|-0.58|279|796
Laiyang|CN|36.98|120.71|212|795
Santiago de Querétaro|MX|20.59|-100.39|121|795
George Town|MY|5.41|100.33|192|794
Hempstead|US|40.70|-73.62|128|793
La Paz|BO|-16.50|-68.12|109|793
Puerto Saíd|EG|31.26|32.31|12|792
Niigata|JP|37.92|139.04|219|791
Hamamatsu|JP|34.71|137.73|219|788
Gongyi|CN|34.75|112.99|212|785
Kasgar|CN|39.45|75.98|212|783
Soacha|CO|4.58|-74.21|75|783
Goma|CD|-1.66|29.22|32|782
Cotonú|BJ|6.37|2.42|45|780
Xingning|CN|24.17|115.67|212|779
Homs|SY|34.73|36.72|175|775
Bucheon|KR|37.50|126.78|211|772
Hamhung|KP|39.97|127.49|204|769
Partido de La Plata|AR|-34.92|-57.95|54|769
Erzurum|TR|39.91|41.28|263|768
Zagreb|HR|45.81|15.98|301|767
Al Ain|AE|24.21|55.74|178|767
Zaria|NG|11.07|7.70|28|766
Pikine|SN|14.74|-17.40|15|765
Batang|ID|-6.91|109.73|184|762
Bahawalpur|PK|29.40|71.67|188|762
Uberlândia|BR|-18.92|-48.28|144|762
Chamdo|CN|31.14|97.18|212|761
Fráncfort del Meno|DE|50.11|8.68|255|761
Kaduna|NG|10.52|7.44|28|760
Temenggung|ID|-7.30|110.17|184|754
Maturín|VE|9.74|-63.19|79|753
Shizuishan|CN|39.01|106.37|212|751
Ciudad Guayana|VE|8.32|-62.69|79|751
Natal|BR|-5.79|-35.21|138|751
Winnipeg|CA|49.90|-97.14|157|750
Regencia de Gunůngkidůl|ID|-7.96|110.60|184|749
Santo André|BR|-23.65|-46.53|144|749
Gowa|ID|-5.33|119.67|195|747
Purworejo|ID|-7.72|110.02|184|745
Dasmariñas|PH|14.33|120.94|196|745
Thiruvananthapuram|IN|8.49|76.95|190|744
Nampula|MZ|-15.12|39.27|35|743
Nerima|JP|35.74|139.65|219|742
Pretoria|ZA|-25.75|28.19|22|742
Cagayán de Oro|PH|8.48|124.65|196|742
Calabar|NG|4.95|8.32|28|741
Bouaké|CI|7.68|-5.03|0|740
Cabinda|AO|-5.57|12.20|31|739
Kumamoto|JP|32.80|130.71|219|738
São José dos Campos|BR|-23.18|-45.89|144|737
Ōta|JP|35.56|139.72|219|737
Seattle|US|47.60|-122.33|111|737
Urmía|IR|37.55|45.07|217|736
Dispur|IN|26.15|91.77|190|735
Emfuleni|ZA|-26.63|27.78|22|733
Namyangju|KR|37.64|127.21|211|732
Ribeirão Preto|BR|-21.18|-47.81|144|732
Osogbo|NG|7.76|4.58|28|731
Tamale|GH|9.41|-0.85|1|730
Maianga|AO|-8.84|13.23|31|728
Jiyuan|CN|35.08|112.58|212|727
Sagamihara|JP|35.57|139.37|219|726
Náyaf|IQ|32.03|44.34|165|725
Sorocaba|BR|-23.50|-47.46|144|724
Kampar|ID|0.31|101.02|203|722
General Santos|PH|6.12|125.17|196|722
Okayama|JP|34.66|133.92|219|720
San Pedro Sula|HN|15.51|-88.03|152|719
Mississauga|CA|43.60|-79.65|154|718
Oslo|NO|59.91|10.74|278|718
Leópolis|UA|49.84|24.03|267|717
Shihezi|CN|44.30|86.03|212|717
Suez|EG|29.97|32.53|12|716
Denver|US|39.74|-104.98|91|716
Ogan Komering Ilir|ID|-3.37|105.37|184|715
Jaboatão dos Guararapes|BR|-8.11|-35.02|138|711
Zaporiyia|UA|47.85|35.12|288|710
Zanzíbar|TZ|-6.17|39.20|16|710
Bhiwandi|IN|19.30|73.07|190|710
Latakia|SY|35.52|35.78|175|709
Subang Jaya|MY|3.06|101.59|192|708
Lombok Occidental|ID|-8.72|116.12|195|708
Bukavu|CD|-2.49|28.84|32|707
Mwanza|TZ|-2.52|32.90|16|706
Saharanpur|IN|29.96|77.55|190|705
Warangal|IN|17.98|79.60|190|705
Zaragoza|ES|41.65|-0.88|272|702
Parachinar|PK|33.90|70.10|188|700
Jeju|KR|33.51|126.52|211|698
Edogawa|JP|35.71|139.87|219|698
Hama|SY|35.16|36.76|175|697
Helsinki|FI|60.17|24.94|261|694
Turfán|CN|42.95|89.18|212|694
Bauchi|NG|10.32|9.84|28|694
Salem|IN|11.65|78.17|190|693
Bremen|DE|53.13|8.73|250|693
Lokoja|NG|8.21|6.56|28|692
Guadalupe|MX|25.67|-100.21|124|692
Cuiabá|BR|-15.60|-56.10|88|692
Reynosa|MX|26.09|-98.28|118|692
Lomas de Zamora|AR|-34.77|-58.40|54|690
Torreón|MX|25.54|-103.42|124|690
Kerbala|IQ|32.62|44.03|165|690
Washington D. C.|US|38.90|-77.04|128|690
Nashville|US|36.16|-86.77|82|689
Sevilla|ES|37.39|-6.00|272|689
San José del Monte|PH|14.81|121.05|196|686
Shizuoka|JP|34.98|138.38|219|686
Adachi|JP|35.77|139.80|219|682
Macao|CN|22.19|113.54|212|682
Oklahoma City|US|35.48|-97.54|82|681
Pontianak|ID|-0.08|109.37|203|681
Rasht|IR|37.28|49.59|217|680
El Paso|US|31.76|-106.49|91|679
Cochín|IN|9.97|76.28|190|677
Situbondo|ID|-7.72|114.05|195|677
Soledad|CO|10.91|-74.79|75|676
Boston|US|42.36|-71.06|128|676
Gotemburgo|SE|57.71|11.97|291|675
Contagem|BR|-19.93|-44.05|144|674
Breslavia|PL|51.11|17.03|300|674
Acapulco de Juárez|MX|16.86|-99.89|121|673
Gorakhpur|IN|26.76|83.37|190|673
San Salvador Centro|SV|13.70|-89.19|95|673
Denpasar|ID|-8.67|115.23|195|670
Vitarte|PE|-12.02|-76.92|110|669
Ch'ŏngjin|KP|41.78|129.78|204|668
Copenhague|DK|55.68|12.57|257|667
Partido de General Pueyrredon|AR|-38.00|-57.55|54|667
Bulawayo|ZW|-20.17|28.57|21|666
Róterdam|NL|51.92|4.48|245|664
Villavicencio|CO|4.14|-73.63|75|664
Toliatti|RU|53.52|49.42|284|663
Majachkalá|RU|42.98|47.51|247|663
Vancouver|CA|49.26|-123.11|156|662
Banjarmasin|ID|-3.31|114.59|195|662
Catia La Mar|VE|10.60|-67.03|79|662
Bacoor|PH|14.46|120.96|196|661
Feira de Santana|BR|-12.27|-38.97|69|661
Jalingo|NG|8.90|11.37|28|660
Sargodha|PK|32.08|72.67|188|660
Buyumbura|BI|-3.38|29.36|11|659
Cheonan|KR|36.81|127.15|211|657
Brampton|CA|43.68|-79.77|154|656
Victoria de Durango|MX|24.02|-104.65|119|655
Jeonju|KR|35.82|127.15|211|653
Portland|US|45.52|-122.68|111|653
Kutai Kartanegara|ID|-0.44|116.98|195|652
Tlaquepaque|MX|20.64|-103.31|70|650
Lodz|PL|51.75|19.47|300|649
Colombo|LK|6.93|79.86|174|648
Guntur|IN|16.30|80.45|190|648
Atenas|GR|37.98|23.73|248|643
Las Vegas|US|36.17|-115.15|111|642
Funabashi|JP|35.69|139.98|219|641
Detroit|US|42.33|-83.05|92|639
Petaling Jaya|MY|3.11|101.61|192|639
Noida|IN|28.57|77.32|190|637
Serdang Bedagai|ID|3.37|99.03|203|635
Tanggamus|ID|-5.48|104.68|184|635
Partido de Quilmes|AR|-34.72|-58.27|54|633
Memphis|US|35.15|-90.05|82|633
Aracaju|BR|-10.92|-37.05|113|633
Bidhannagar|IN|22.58|88.42|190|632
Cochabamba|BO|-17.39|-66.16|109|632
Bengasi|LY|32.12|20.07|47|632
Sambas|ID|1.42|109.33|203|627
Glasgow|GB|55.86|-4.25|270|626
Namangán|UZ|41.00|71.67|215|626
Bhilai|IN|21.21|81.38|190|626
Rokan Hilir|ID|2.17|100.83|203|626
Kitwe|ZM|-12.82|28.21|33|625
Bacólod|PH|10.67|122.95|196|625
Palermo|IT|38.12|13.36|283|625
Mangalore|IN|12.87|74.84|190|624
Ansan|KR|37.32|126.82|211|623
Ogan Komering Ulu Oriental|ID|-3.86|104.75|184|623
El Mansurá|EG|31.05|31.38|12|622
Barnaúl|RU|53.36|83.79|169|622
Düsseldorf|DE|51.23|6.78|255|619
Aceh Septentrional|ID|4.92|97.00|203|619
Vilna|LT|54.69|25.28|298|619
Helwan|EG|29.85|31.33|12|619
Thulamela|ZA|-22.95|30.48|22|618
Al Hudayda|YE|14.80|42.95|158|618
Joinville|BR|-26.30|-48.85|144|616
Izhevsk|RU|56.85|53.22|266|616
Leipzig|DE|51.34|12.37|250|616
Jabárovsk|RU|48.48|135.07|209|616
Las Piñas|PH|14.45|120.98|196|616
Taiz|YE|13.58|44.02|158|615
Bucaramanga|CO|7.12|-73.12|75|615
Kandahar|AF|31.62|65.72|187|614
Uliánovsk|RU|54.32|48.37|294|613
Rembang|ID|-6.72|111.35|184|612
Jambi|ID|-1.63|103.61|184|612
Indragiri Hilir|ID|-0.32|103.16|203|610
Stuttgart|DE|48.78|9.18|255|609
Kozhikode|IN|11.25|75.78|190|609
Kepez|TR|36.94|30.71|263|609
Kuantan|MY|3.82|103.33|192|608
Gold Coast|AU|-28.02|153.40|238|608
Pyeongtaek|KR|36.99|127.09|211|607
Cuttack|IN|20.45|85.87|190|606
Rayán|QA|25.31|51.37|205|606
Irkutsk|RU|52.29|104.28|183|606
Malanje|AO|-9.54|16.34|31|604
Krivói Rog|UA|47.91|33.39|288|604
Ciudad de Yibuti|DJ|11.60|43.15|17|604
Tianchang|CN|32.69|119.00|212|604
Túnez|TN|36.80|10.18|48|603
San Miguel de Tucumán|AR|-26.82|-65.22|64|602
Dortmund|DE|51.51|7.47|250|601
Musi Banyuasin|ID|-2.89|103.81|184|600
Málaga|ES|36.72|-4.42|272|599
Uíge|AO|-7.61|15.06|31|599
Balikpapan|ID|-1.24|116.86|195|598
Kubu Raya|ID|0.02|109.34|203|597
Durban|ZA|-29.86|31.02|22|595
Salta|AR|-24.79|-65.41|61|595
Kawaguchi|JP|35.81|139.72|219|594
Kagoshima|JP|31.60|130.56|219|594
Irapuato|MX|20.67|-101.35|121|593
Dublín|IE|53.35|-6.26|258|593
El-Mahalla El-Kubra|EG|30.97|31.17|12|593
Sialkot|PK|32.50|74.53|188|592
Vladivostok|RU|43.12|131.89|223|592
Pereira|CO|4.81|-75.69|75|591
Gaza|PS|31.51|34.46|180|590
Riga|LV|56.95|24.11|282|589
Zahedán|IR|29.49|60.85|217|588
Florianópolis|BR|-27.59|-48.55|144|587
Cimahi|ID|-6.88|107.54|184|587
Mbale|UG|1.07|34.17|24|586
Baltimore|US|39.29|-76.61|128|586
Partido de Almirante Brown|AR|-34.78|-58.40|54|585
Biñán|PH|14.33|121.08|196|584
Shah Alam|MY|3.08|101.53|192|584
Suginami|JP|35.70|139.64|219|584
Partido de Merlo|AR|-34.67|-58.72|54|582
Londrina|BR|-23.31|-51.16|144|581
Itabashi|JP|35.75|139.71|219|581
Taif|SA|21.27|40.42|208|580
Puerto Sudán|SD|19.62|37.22|25|580
Serra|BR|-20.13|-40.31|144|580
Tuxtla Gutiérrez|MX|16.75|-93.12|120|579
Dehradun|IN|30.32|78.03|190|578
Milwaukee|US|43.05|-87.95|82|577
Malegaon|IN|20.55|74.53|190|577
Partido de Moreno|AR|-34.65|-58.78|54|577
Hachiōji|JP|35.67|139.32|219|576
Calambá|PH|14.22|121.17|196|575
Quebec|CA|46.82|-71.22|123|574
Puente Alto|CL|-33.62|-70.58|142|574
Ketapang|ID|-1.58|110.50|203|574
Essen|DE|51.45|7.01|255|574
Kabinda|CD|-6.13|24.48|32|572
Hamilton|CA|43.26|-79.87|154|569
Surrey|CA|49.18|-122.85|156|568
Ciudad Bolívar|VE|8.10|-63.55|79|568
Callao|PE|-12.05|-77.14|110|568
Dār as-Salām|EG|29.99|31.24|12|568
Génova|IT|44.41|8.93|283|567
Chisináu|MD|47.02|28.84|256|567
Durgapur|IN|23.55|87.32|190|567
Albuquerque|US|35.08|-106.65|91|565
Asansol|IN|23.68|86.97|190|564
Yaroslavl|RU|57.63|39.89|277|564
Dresde|DE|51.05|13.74|250|563
Asiut|EG|27.19|31.17|12|562
Bello|CO|6.33|-75.56|75|562
Benguela|AO|-12.55|13.42|31|562
Ciudad-balneario de Sochi|RU|43.59|39.72|299|562
El Obeid|SD|13.18|30.22|25|560
Muara Enim|ID|-4.23|103.61|184|558
Ensenada|MX|31.86|-116.61|153|557
Rokan Hulu|ID|0.93|100.50|203|557
Wuhai|CN|39.68|106.82|212|557
Herat|AF|34.34|62.20|187|556
Aparecida de Goiânia|BR|-16.82|-49.24|77|556
Hamadán|IR|34.80|48.52|217|554
Rourkela|IN|22.25|84.88|190|553
Chiclayo|PE|-6.77|-79.84|110|553
Muntinlupa|PH|14.38|121.05|196|552
Surakarta|ID|-7.57|110.82|184|552
Mequinez|MA|33.88|-5.55|13|552
Amravati|IN|20.93|77.75|190|549
La Haya|NL|52.08|4.31|245|548
Náberezhnye Chelny|RU|55.71|52.37|294|548
Andijon|UZ|40.78|72.35|215|548
Mánchester|GB|53.48|-2.25|270|548
Nellore|IN|14.43|79.97|190|548
Samarcanda|UZ|39.65|66.98|210|546
Bushbuckridge|ZA|-24.56|31.52|22|546
Ibagué|CO|4.44|-75.20|75|546
Lisboa|PT|38.71|-9.14|268|546
Tomsk|RU|56.49|84.95|220|545
Valledupar|CO|10.46|-73.26|75|544
Pesawaran|ID|-5.43|105.18|184|543
Kémerovo|RU|55.33|86.07|220|543
Tucson|US|32.22|-110.93|133|543
Ajmer|IN|26.47|74.64|190|542
Fresno|US|36.78|-119.79|111|542
Heroica Matamoros|MX|25.85|-97.50|118|542
Mbeya|TZ|-8.90|33.45|16|542
Nasiriya|IQ|31.04|46.26|165|542
Al-Hillah|IQ|32.48|44.43|165|541
Juiz de Fora|BR|-21.75|-43.35|144|541
Sekondi-Takoradi|GH|4.93|-1.76|1|540
Karangasem|ID|-8.37|115.52|195|539
Sahiwal|PK|30.67|73.11|188|538
Agadir|MA|30.42|-9.58|13|538
Kermán|IR|30.29|57.07|217|538
Oremburgo|RU|51.77|55.10|284|537
Leeds|GB|53.80|-1.54|270|536
Kasala|SD|15.45|36.40|25|536
Gimhae|KR|35.23|128.88|211|534
Banjar|ID|-3.41|114.85|195|532
Núremberg|DE|49.45|11.08|255|531
Beira|MZ|-19.83|34.85|35|531
Yazd|IR|31.90|54.37|217|530
Santo Domingo Norte|DO|18.55|-69.90|143|529
Amberes|BE|51.22|4.40|252|529
Touba|SN|14.87|-15.90|15|529
Bikaner|IN|28.02|73.32|190|529
Kosti|SD|13.17|32.67|25|528
Ndola|ZM|-12.97|28.63|33|528
Mixco|GT|14.63|-90.61|100|528
Himeji|JP|34.82|134.69|219|528
Bandar Abbas|IR|27.19|56.28|217|527
Santa Teresa del Tuy|VE|10.23|-66.65|79|525
Sacramento|US|38.58|-121.49|111|525
Caxias do Sul|BR|-29.17|-51.18|144|524
Kōtō|JP|35.67|139.82|219|523
Hannover|DE|52.37|9.74|250|523
Agartala|IN|23.83|91.27|190|523
Bengkalis|ID|1.49|102.08|203|522
Maipú|CL|-33.52|-70.77|142|522
Arak|IR|34.09|49.70|217|521
Buca|TR|38.39|27.17|263|521
Paju|KR|37.83|126.82|211|521
Pohang|KR|36.03|129.37|211|520
Riazán|RU|54.63|39.74|277|519
Campos dos Goytacazes|BR|-21.75|-41.32|144|519
Lyon|FR|45.77|4.83|279|519
Bima|ID|-8.57|119.04|195|519
Fayún|EG|29.30|30.83|12|519
Agam|ID|-0.27|100.00|184|519
Utsunomiya|JP|36.56|139.88|219|518
Sheffield|GB|53.38|-1.47|270|518
Porto Velho|BR|-8.76|-63.90|136|518
Makurdi|NG|7.73|8.54|28|517
Makhado|ZA|-23.00|29.75|22|516
Karagandá|KZ|49.80|73.12|159|516
Rabat|MA|34.02|-6.84|13|516
Ujjain|IN|23.18|75.78|190|515
Toulouse|FR|43.60|1.44|279|515
Siheung|KR|37.38|126.80|211|514
Liverpool|GB|53.41|-2.99|270|513
Patan|NP|27.68|85.33|189|513
Pesisir Meridional|ID|-1.35|100.57|184|513
Polewali Mandar|ID|-3.41|119.33|195|513
Kuito|AO|-12.38|16.93|31|513
Sodo|ET|6.86|37.76|2|512
Amara|IQ|31.83|47.15|165|512
Carrefour|HT|18.53|-72.40|134|511
Kansas City|US|39.05|-94.58|82|508
Kenitra|MA|34.25|-6.58|13|508
Jhansi|IN|25.45|78.57|190|507
Matsuyama|JP|33.84|132.77|219|507
Raleigh|US|35.78|-78.64|128|506
Uchda|MA|34.69|-1.91|13|506
Ulhasnagar|IN|19.22|73.15|190|506
Santiago de Cuba|CU|20.02|-75.83|104|506
Santa Marta|CO|11.24|-74.20|75|506
Nagqu|CN|31.48|92.06|212|505
Mesa|US|33.41|-111.83|133|504
São José do Rio Preto|BR|-20.82|-49.38|144|504
Jammu|IN|32.74|74.87|190|502
Ife|NG|7.47|4.57|28|502
Mazatlán|MX|23.22|-106.41|119|501
Boa Vista|BR|2.82|-60.67|74|501
Duisburgo|DE|51.43|6.76|255|501
Yuba|SS|4.85|31.58|23|500
Ciudad del Ramadon 10|EG|30.30|31.75|12|500
Ctesifonte|IQ|33.09|44.58|165|500
Sukkur|PK|27.70|68.87|188|500
Gómel|BY|52.44|30.98|275|500
Hsinchu|TW|24.80|120.97|214|499
Atlanta|US|33.75|-84.39|128|499
Lapulapu|PH|10.31|123.95|196|498
Matsudo|JP|35.79|139.90|219|498
Cheboksari|RU|56.13|47.25|294|497
San Salvador Este|SV|13.70|-89.15|95|497
Niterói|BR|-22.88|-43.10|144|497
Florencio Varela|AR|-34.82|-58.28|54|496
Ichikawa|JP|35.72|139.93|219|496
Staten Island|US|40.57|-74.15|128|496
Kilamba|AO|-9.00|13.27|31|494
Nyala|SD|12.05|24.88|25|493
Villa Nueva|GT|14.53|-90.60|100|492
Bisáu|GW|11.86|-15.58|8|492
Kota Bharu|MY|6.13|102.25|192|491
Higashiōsaka|JP|34.68|135.60|219|491
Larkana|PK|27.56|68.23|188|491
Karamay|CN|45.59|84.87|212|490
Ajman|AE|25.40|55.48|178|490
Fetakgomo Tubatse|ZA|-24.45|30.10|22|490
Kaliningrado|RU|54.72|20.50|265|489
King Sabata Dalindyebo|ZA|-31.76|28.67|22|488
Belgaum|IN|15.86|74.50|190|488
Edimburgo|GB|55.95|-3.19|270|488
Penza|RU|53.20|45.00|287|488
Gdansk|PL|54.35|18.65|300|488
Nishinomiya|JP|34.74|135.34|219|487
Murcia|ES|37.98|-1.13|272|486
Windhoek|NA|-22.57|17.08|49|486
Omaha|US|41.26|-95.94|82|486
Brookhaven|US|40.78|-72.92|128|486
Sebastopol|UA|44.60|33.52|288|485
Gianyar|ID|-8.47|115.28|195|485
Vellore|IN|12.93|79.13|190|485
Ángeles|PH|15.15|120.58|196|483
Belford Roxo|BR|-22.76|-43.40|144|483
General Trias|PH|14.38|120.88|196|482
Zarqa|JO|32.08|36.10|160|481
Bratislava|SK|48.15|17.11|251|481
Bafoussam|CM|5.47|10.42|18|480
Sylhet|BD|24.90|91.87|176|480
Colorado Springs|US|38.86|-104.79|91|479
Ananindeua|BR|-1.37|-48.37|72|479
East London|ZA|-33.02|27.90|22|479
Chiniot|PK|31.72|72.98|188|478
Sanggau|ID|0.12|110.60|203|478
Ōita|JP|33.24|131.61|219|477
Kírov|RU|58.60|49.65|266|476
Wajo|ID|-4.13|120.03|195|476
Kurashiki|JP|34.59|133.77|219|475
Gaya|IN|24.75|85.02|190|474
Iloílo|PH|10.70|122.57|196|474
Sheikhupura|PK|31.71|74.00|188|473
Piura|PE|-5.20|-80.63|110|473
Vila Velha|BR|-20.34|-40.29|144|473
Russeifa|JO|32.02|36.05|160|473
Way Kanan|ID|-4.45|104.53|184|472
Bristol|GB|51.45|-2.60|270|472
Morogoro|TZ|-6.82|37.66|16|471
San Juan|AR|-31.54|-68.54|62|471
Mariquina|PH|14.65|121.10|196|471
Sib|OM|23.67|58.16|197|471
Mbandaka|CD|0.05|18.26|27|470
Nicolaiev|UA|46.98|32.00|288|470
Mazari Sharif|AF|36.70|67.12|187|469
Kadıköy|TR|40.99|29.04|263|468
Baquba|IQ|33.74|44.64|165|468
Tel Aviv|IL|32.08|34.78|186|468
Mactán|PH|10.30|123.97|196|468
Buraidá|SA|26.33|43.97|208|467
Long Beach|US|33.77|-118.20|111|467
Kupang|ID|-10.16|123.58|195|467
Ambattur|IN|13.10|80.16|190|466
Astracán|RU|46.35|48.03|247|466
Mandalúyong|PH|14.58|121.03|196|466
Constantina|DZ|36.37|6.61|3|465
Junagadh|IN|21.52|70.47|190|465
Jinchang|CN|38.52|102.19|212|464
Uijeongbu|KR|37.75|127.04|211|463
Esna|EG|25.29|32.56|12|463
Kanazawa|JP|36.56|136.66|219|462
Asunción|PY|-25.28|-57.63|67|462
Manado|ID|1.49|124.84|195|462
Partido de Lanús|AR|-34.70|-58.40|54|461
Badung|ID|-8.58|115.18|195|461
Jalgaon|IN|21.02|75.57|190|460
Fukuyama|JP|34.49|133.36|219|460
Virginia Beach|US|36.85|-75.98|128|459
Padang Pariaman|ID|-0.60|100.28|184|458
Tabanan|ID|-8.55|115.12|195|458
Kurnool|IN|15.82|78.03|190|458
Tallin|EE|59.44|24.75|292|458
Tula|RU|54.20|37.62|277|457
Kolwezi|CD|-10.72|25.47|32|456
Amagasaki|JP|34.73|135.41|219|456
Malaca|MY|2.19|102.25|192|455
Emalahleni|ZA|-26.02|29.16|22|455
Manizales|CO|5.07|-75.51|75|454
Pringsewu|ID|-5.42|104.93|184|453
Pásay|PH|14.54|121.00|196|453
Katsushika|JP|35.74|139.85|219|452
Rodríguez|PH|14.72|121.12|196|451
Udaipur|IN|24.58|73.68|190|451
Mogi das Cruzes|BR|-23.52|-46.19|144|451
Stávropol|RU|45.05|41.98|299|451
Laval|CA|45.58|-73.75|154|451
Partido de San Martín|AR|-34.57|-58.52|54|451
Betim|BR|-19.97|-44.20|144|450
Sirajganj|BD|24.45|89.72|176|450
Sintra|PT|38.80|-9.39|268|450
Maheshtala|IN|22.51|88.25|190|448
Islamshahr|IR|35.55|51.23|217|448
Rajshahi|BD|24.37|88.60|176|448
Partido de Tigre|AR|-34.42|-58.58|54|447
Ado Ekiti|NG|7.62|5.22|28|447
Batman|TR|37.88|41.13|263|446
Pidie|ID|5.08|96.11|203|444
Kahramanmaraş|TR|37.59|36.95|263|444
Xalapa-Enríquez|MX|19.53|-96.92|121|443
Macapá|BR|0.03|-51.07|72|443
Tonalá|MX|20.62|-103.25|70|442
Miami|US|25.77|-80.19|128|442
São João de Meriti|BR|-22.80|-43.37|144|441
Zúrich|CH|47.37|8.54|302|441
Korhogo|CI|9.46|-5.63|0|441
Oakland|US|37.80|-122.25|111|441
Halifax|CA|44.65|-63.57|103|440
Parigi Moutong|ID|0.34|120.18|195|440
Montes Claros|BR|-16.73|-43.86|69|438
Sunchon|KP|39.42|125.93|204|437
Fujisawa|JP|35.34|139.49|219|437
Sangli|IN|16.87|74.57|190|437
Siguiri|GN|11.42|-9.16|14|437
Lobito|AO|-12.35|13.55|31|436
Ulán-Udé|RU|51.83|107.61|183|435
Palma de Mallorca|ES|39.57|2.65|272|435
Bulukumba|ID|-5.42|120.23|195|435
Kursk|RU|51.74|36.19|277|435
Machida|JP|35.55|139.44|219|434
IJsselmonde|NL|51.87|4.52|245|434
Surgut|RU|61.25|73.43|200|433
Dutse|NG|11.70|9.33|28|432
Santa Rosa|PH|14.32|121.12|196|431
Zanjan|IR|36.67|48.48|217|431
Khamis Mushait|SA|18.30|42.73|208|431
Letópolis|EG|30.12|31.13|12|431
Awka|NG|6.22|7.08|28|430
Corrientes|AR|-27.48|-58.82|64|430
Minneapolis|US|44.98|-93.27|82|430
Sidi Bouzid|TN|35.04|9.49|48|430
Uyo|NG|5.05|7.93|28|430
Masan|KR|35.18|128.55|211|430
Tanta|EG|30.78|31.00|12|430
Ismailía|EG|30.58|32.27|12|429
Matjhabeng|ZA|-27.97|26.73|22|429
Cusco|PE|-13.52|-71.98|110|428
Ogan Ilir|ID|-3.43|104.63|184|428
Sokoto|NG|13.06|5.23|28|428
Kashiwa|JP|35.87|139.98|219|428
Bireuen|ID|5.08|96.60|203|427
Malatya|TR|38.35|38.31|263|426
Motihari|IN|26.65|84.92|190|426
Aomori|JP|40.82|140.75|219|426
Tepic|MX|21.50|-104.90|70|426
Akola|IN|20.73|77.00|190|426
Kabupaten Pasaman Barat|ID|0.28|99.52|184|425
Buenaventura|CO|3.88|-77.03|75|424
Piracicaba|BR|-22.73|-47.65|144|423
Eyüp|TR|41.08|28.94|263|423
Tetuán|MA|35.57|-5.38|13|423
Yogyakarta|ID|-7.80|110.39|184|423
Sumqayit|AZ|40.60|49.67|167|423
Skopie|MK|42.00|21.43|289|423
Likasi|CD|-10.98|26.73|32|423
London|CA|42.98|-81.25|154|422
Toyota|JP|35.08|137.16|219|422
Elazığ|TR|38.67|39.22|263|422
Pa-An|MM|16.89|97.63|224|422
Gumi|KR|36.21|128.35|211|421
Rahim Yar Khan|PK|28.42|70.30|188|420
Manisa|TR|38.61|27.43|263|420
Seremban|MY|2.73|101.94|192|420
Campina Grande|BR|-7.23|-35.88|138|419
Lahat|ID|-3.79|103.54|184|419
Santos|BR|-23.93|-46.33|144|419
Molucas Centrales|ID|-3.30|128.96|195|419
Petrolina|BR|-9.39|-40.51|69|418
Taraz|KZ|42.88|71.37|159|418
Mauá|BR|-23.67|-46.46|144|418
Aceh Oriental|ID|4.62|97.62|203|418
Lugansk|RU|48.57|39.30|299|418
Takamatsu|JP|34.34|134.05|219|418
Kulon Progo|ID|-7.86|110.16|184|417
Matlosana|ZA|-26.83|26.50|22|417
Arusha|TZ|-3.37|36.68|16|416
Indragiri Hulu|ID|-0.55|102.32|203|416
Greater Tzaneen|ZA|-23.86|30.28|22|416
Nuevo Laredo|MX|27.48|-99.53|124|416
Ajdabiya|LY|30.76|20.23|47|416
Shinagawa|JP|35.61|139.73|219|416
Labuhanbatu|ID|2.27|100.10|203|414
Jhang|PK|31.27|72.32|188|414
Jayapura|ID|-2.54|140.70|185|413
Tulsa|US|36.13|-95.94|82|413
Toyama|JP|36.70|137.21|219|413
Tver|RU|56.86|35.92|277|413
Sanandaj|IR|35.31|47.00|217|413
Kutai Oriental|ID|1.04|117.83|195|413
Gebze|TR|40.80|29.43|263|412
Pinrang|ID|-3.78|119.63|195|412
Tirunelveli|IN|8.73|77.71|190|411
Nkomazi|ZA|-25.67|31.67|22|411
Pasto|CO|1.21|-77.27|75|411
UMhlathuze|ZA|-28.79|31.94|22|410
Bellary|IN|15.15|76.93|190|410
Caruaru|BR|-8.28|-35.98|138|410
Sebennitos|EG|30.96|31.24|12|410
Maringá|BR|-23.43|-51.94|77|410
Kom Ombo|EG|24.47|32.95|12|409
Mataram|ID|-8.58|116.12|195|409
Santa Fe|AR|-31.63|-60.70|56|409
Magnitogorsk|RU|53.38|59.03|225|408
Siak|ID|0.97|102.01|203|407
Waukesha|US|43.02|-88.31|82|407
Patiala|IN|30.57|76.63|190|406
Đà Lạt|VN|11.94|108.44|182|406
Kapuas|ID|-3.00|114.38|195|406
Ogan Komering Ulu del Sur|ID|-4.66|104.01|184|406
Jeneponto|ID|-5.63|119.73|195|405
Carapicuíba|BR|-23.52|-46.84|144|405
Nagasaki|JP|32.75|129.88|219|405
Santiago|CL|-33.45|-70.67|142|404
Mandailing Natal|ID|0.78|99.25|203|404
Maros|ID|-5.02|119.57|195|404
Kotawaringin Oriental|ID|-2.08|112.75|203|404
Bakersfield|US|35.37|-119.02|111|403
Qazvin|IR|36.29|50.00|217|403
Brno|CZ|49.20|16.61|281|403
Jundiaí|BR|-23.19|-46.88|144|402
Tarlac|PH|15.49|120.59|196|402
Asuán|EG|24.09|32.90|12|402
Bogra|BD|24.85|89.37|176|401
Wah Cantonment|PK|33.79|72.73|188|401
Bhagalpur|IN|25.25|87.02|190|400
Gifu|JP|35.43|136.76|219|400
Atalaya|CO|7.91|-72.53|75|400
Montería|CO|8.76|-75.89|75|400
Duma|SY|33.57|36.40|175|400
Toyonaka|JP|34.78|135.47|219|399
Dera Ghazi Khan|PK|30.05|70.63|188|399
Anápolis|BR|-16.33|-48.95|77|399
Sintang|ID|-0.08|112.08|203|399
Kisumu|KE|-0.10|34.75|40|398
Kikwit|CD|-5.03|18.82|27|398
Wichita|US|37.69|-97.34|82|398
Miyazaki|JP|31.91|131.42|219|397
Kollam|IN|8.89|76.59|190|397
Gwangju|KR|37.41|127.26|211|397
Hirakata|JP|34.81|135.65|219|397
Vitória da Conquista|BR|-14.87|-40.84|69|397
Sandakan|MY|5.84|118.12|193|396
Pangandaran|ID|-7.70|108.49|184|396
Chimbote|PE|-9.07|-78.59|110|395
Deir ez-Zor|SY|35.33|40.15|175|395
Pilar|AR|-34.47|-58.92|54|395
Arlington|US|32.71|-97.12|82|394
Diadema|BR|-23.69|-46.62|144|393
Saurimo|AO|-9.66|20.39|31|393
Bauru|BR|-22.31|-49.06|144|393
Yola|NG|9.20|12.48|28|393
Muzaffarnagar|IN|29.47|77.70|190|393
Nha Trang|VN|12.24|109.19|182|392
Landak|ID|0.42|109.76|203|392
Sejong|KR|36.49|127.28|211|392
Bolonia|IT|44.49|11.34|283|392
Diwaniya|IQ|31.99|44.92|165|392
Solok|ID|-0.97|100.82|184|391
Thiès|SN|14.79|-16.92|15|391
San-Pédro|CI|4.73|-6.63|0|391
San Pedro|AR|-26.62|-54.11|54|391
Yokosuka|JP|35.28|139.67|219|390
Hafar Al-Batin|SA|28.43|45.96|208|390
Malabon|PH|14.66|120.96|196|390
Tirana|AL|41.33|19.82|293|389
Newcastle|ZA|-27.75|29.92|22|389
Aktobe|KZ|50.28|57.23|162|388
Szczecin|PL|53.42|14.56|300|388
Cilegon|ID|-6.02|106.02|184|388
Lipá|PH|13.94|121.16|196|387
Oyo|NG|7.83|3.93|28|387
Caintá|PH|14.57|121.12|196|386
Aurora|US|39.71|-104.81|91|386
Bhatpara|IN|22.87|88.41|190|386
Butuán|PH|8.95|125.54|196|386
Okazaki|JP|34.95|137.17|219|385
Labuhanbatu Utara|ID|2.33|99.64|203|385
Tampa|US|27.95|-82.46|128|385
Suita|JP|34.76|135.52|219|385
Arua|UG|3.03|30.91|24|385
Yidu|CN|30.39|111.45|212|385
Kakinada|IN|16.93|82.22|190|384
Nueva Orleans|US|29.98|-90.08|82|384
Buldón|PH|7.52|124.37|196|383
Ciudad de Cotabato|PH|7.22|124.25|196|383
Christchurch|NZ|-43.53|172.64|315|383
Gusau|NG|12.17|6.67|28|383
Hancheng|CN|35.48|110.44|212|383
Menongue|AO|-14.66|17.68|31|383
Las Palmas de Gran Canaria|ES|28.13|-15.43|229|382
Belas|AO|-9.06|13.15|31|382
Canberra|AU|-35.29|149.13|244|381
Neiva|CO|2.93|-75.29|75|380
Aceh Besar|ID|5.37|95.53|203|379
Jubail|SA|27.00|49.67|208|379
Huancayo|PE|-12.07|-75.22|110|378
Ichinomiya|JP|35.30|136.80|219|378
Antioquía|TR|36.20|36.16|263|378
Iquitos|PE|-3.73|-73.25|110|378
Kut|IQ|32.51|45.82|165|378
San Fernando|PH|15.03|120.68|196|378
Panihati|IN|22.69|88.37|190|377
Lianzhou|CN|24.79|112.37|212|377
Pétion-Ville|HT|18.51|-72.29|134|377
Seis de Octubre|EG|29.94|30.93|12|376
Cariacica|BR|-20.26|-40.42|144|376
İzmit|TR|40.77|29.95|263|376
Ponta Grossa|BR|-25.09|-50.16|144|376
Dhule|IN|20.90|74.78|190|376
Osh|KG|40.53|72.78|171|375
Itaquaquecetuba|BR|-23.49|-46.35|144|375
Cumaná|VE|10.45|-64.17|79|375
Rohtak|IN|28.90|76.57|190|374
Bhawana|PK|31.57|72.65|188|374
Jorramabad|IR|33.47|48.35|217|373
Takasaki|JP|36.32|139.00|219|373
Cleveland|US|41.50|-81.69|128|373
Ambon|ID|-3.70|128.18|195|372
Briansk|RU|53.24|34.37|277|372
Malakwal|PK|32.55|73.21|188|372
Toyohashi|JP|34.77|137.39|219|372
Az Zubayr|IQ|30.39|47.71|165|370
Vínnitsa|UA|49.24|28.47|267|370
Malmö|SE|55.56|13.02|291|369
Leicester|GB|52.64|-1.13|270|369
Baguió|PH|16.41|120.59|196|368
Iligan|PH|8.23|124.25|196|368
Partido de Avellaneda|AR|-34.67|-58.35|54|368
Nagano|JP|36.65|138.19|219|367
La Florida|CL|-33.55|-70.57|142|367
Namp'o|KP|38.73|125.40|204|367
Alicante|ES|38.35|-0.48|272|366
Avellaneda|AR|-34.66|-58.37|54|366
Lima Puluh Kota|ID|-0.02|100.59|184|366
Bilaspur|IN|22.15|82.02|190|366
Franca|BR|-20.54|-47.40|144|365
Iseyin|NG|7.97|3.60|28|365
Sivas|TR|39.75|37.02|263|365
Cabúyao|PH|14.28|121.12|196|365
Samba|AO|-8.88|13.19|31|365
Grodno|BY|53.67|23.82|275|365
Rio Branco|BR|-9.98|-67.81|140|365
Mandaue|PH|10.33|123.93|196|364
Partido de Tres de Febrero|AR|-34.60|-58.56|54|364
Mardan|PK|34.20|72.04|188|364
Santo Domingo Oeste|DO|18.50|-70.00|143|363
Wŏnsan|KP|39.17|127.43|204|363
Coventry|GB|52.42|-1.52|270|363
Tanah Datar|ID|-0.45|100.58|184|362
Geita|TZ|-2.87|32.23|16|362
Aarhus|DK|56.17|10.25|257|362
Cuenca|EC|-2.90|-79.00|101|362
Blumenau|BR|-26.92|-49.07|144|361
Santarém|BR|-2.44|-54.71|141|361
Florencia|IT|43.77|11.25|283|361
Pelalawan|ID|0.21|102.19|203|361
Sucre|BO|-19.05|-65.26|109|361
Bengkulu|ID|-3.80|102.26|184|360
Keelung|TW|25.13|121.74|214|360
Bhilwara|IN|25.35|74.64|190|359
Utrecht|NL|52.09|5.12|245|359
Palu|ID|-0.90|119.86|195|359
Sinuiju|KP|40.10|124.40|204|359
Umuahia|NG|5.53|7.48|28|359
Palmira|CO|3.53|-76.30|75|359
Bochum|DE|51.48|7.22|255|359
Berazategui|AR|-34.77|-58.21|54|359
Ciudad Ondo|NG|7.08|4.83|28|358
Batangas|PH|13.75|121.05|196|358
Islas Pangkajene|ID|-4.75|119.50|195|358
Vítebsk|BY|55.18|30.17|275|358
Niza|FR|43.70|7.27|279|358
Cubal|AO|-13.03|14.23|31|358
Luena|AO|-11.78|19.91|31|357
Wuppertal|DE|51.27|7.18|255|357
Muar|MY|2.05|102.56|192|357
Vũng Tàu|VN|10.40|107.14|182|357
Uberaba|BR|-19.75|-47.93|144|357
Kunduz|AF|36.73|68.86|187|357
Les Gonaïves|HT|19.45|-72.69|134|356
Ulanhot|CN|46.07|122.07|212|356
Caucaia|BR|-3.73|-38.66|96|356
Gadarif|SD|14.03|35.38|25|355
Kawagoe|JP|35.93|139.49|219|355
Pokhara|NP|28.21|83.99|189|354
Maluti a Phofung|ZA|-28.55|29.08|22|353
Wakayama|JP|34.23|135.17|219|353
Kita-ku|JP|35.75|139.73|219|353
Mahilióu|BY|53.91|30.34|275|353
Luwu Septentrional|ID|-2.60|120.25|195|353
Gimpo|KR|37.62|126.71|211|353
Muaro Jambi|ID|-1.45|103.52|184|352
Nara|JP|34.69|135.80|219|352
Yenagoa|NG|4.92|6.26|28|352
Nam Định|VN|20.42|106.17|182|352
Cabimas|VE|10.40|-71.43|79|352
Bilbao|ES|43.26|-2.94|272|351
Honolulu|US|21.30|-157.86|323|351
Ibb|YE|13.97|44.17|158|351
Ahmednagar|IN|19.08|74.73|190|351
Gorgán|IR|36.85|54.43|217|351
Partido de Malvinas Argentinas|AR|-34.45|-58.63|54|351
Sarıyer|TR|41.17|29.05|263|350
Semey|KZ|50.41|80.23|159|350
Holguín|CU|20.89|-76.26|104|350
Ciudad del Este|PY|-25.52|-54.62|67|350
Olinda|BR|-8.01|-34.85|138|350
Praia Grande|BR|-24.01|-46.41|144|350
São José dos Pinhais|BR|-25.54|-49.21|144|350
Quelimane|MZ|-17.88|36.89|35|350
Bamenda|CM|5.96|10.15|18|349
Ray Nkonyeni|ZA|-30.78|30.25|22|349
Antofagasta|CL|-23.65|-70.40|142|349
Cascavel|BR|-24.96|-53.45|77|348
Pamukkale|TR|37.76|29.10|263|348
Canoas|BR|-29.92|-51.18|144|348
Takatsuki|JP|34.85|135.62|219|347
Brest|BY|52.08|23.66|275|347
Anaheim|US|33.84|-117.89|111|347
Batu Bara|ID|3.16|99.53|203|347
Tarso|TR|36.92|34.90|263|347
Tanch'ŏn|KP|40.46|128.91|204|346
Ciudad heroica de Novorosíisk|RU|44.72|37.77|299|346
Pelotas|BR|-31.77|-52.34|144|345
Belfast|GB|54.60|-5.93|270|345
Kadapa|IN|14.47|78.82|190|345
Tokorozawa|JP|35.80|139.47|219|344
Cabanatúan|PH|15.49|120.97|196|344
Maseru|LS|-29.31|27.48|36|344
Vitória|BR|-20.31|-40.30|144|343
Makéyevka|UA|48.06|37.96|288|343
Ōtsu|JP|35.02|135.85|219|343
Gómez Palacio|MX|25.57|-103.49|124|342
San Juan|US|18.47|-66.12|128|342
Paulista|BR|-7.94|-34.87|138|342
Rajahmundry|IN|16.98|81.78|190|342
Koshigaya|JP|35.89|139.79|219|342
Vladímir|RU|56.13|40.41|277|342
Jinju|KR|35.19|128.08|211|342
Alwar|IN|27.57|76.62|190|341
Owo|NG|7.20|5.59|28|341
Nakano|JP|35.71|139.66|219|341
Yamusukro|CI|6.82|-5.27|0|340
Govan Mbeki|ZA|-26.47|29.20|22|340
Villahermosa|MX|17.99|-92.92|120|340
Buôn Ma Thuột|VN|12.67|108.05|182|340
Ash-Shurūq|EG|30.14|31.63|12|340
Tanza|PH|14.39|120.85|196|339
Markham|CA|43.88|-79.25|154|339
Partido de Esteban Echeverría|AR|-34.80|-58.47|54|338
Puerto Plata|DO|19.80|-70.69|143|338
Chitá|RU|52.03|113.50|173|337
Randburg|ZA|-26.09|28.01|22|337
Partido de Bahía Blanca|AR|-38.70|-62.27|54|337
Iwaki|JP|37.05|140.89|219|336
Tanah Laut|ID|-3.80|114.78|195|336
Simferópol|UA|44.95|34.10|288|335
San José|CR|9.93|-84.08|85|335
Orlando|US|28.53|-81.39|128|335
Santo Domingo|EC|-0.25|-79.17|101|335
Lublin|PL|51.25|22.57|300|335
Plovdiv|BG|42.14|24.74|290|334
Barueri|BR|-23.51|-46.88|144|334
Muzaffarpur|IN|26.12|85.38|190|333
Pavlodar|KZ|52.32|76.96|206|333
Öskemen|KZ|49.95|82.62|159|333
Viña del Mar|CL|-33.02|-71.55|142|333
Los Teques|VE|10.34|-67.04|79|333
Salalah|OM|17.02|54.09|197|332
Maebashi|JP|36.39|139.06|219|332
Bielefeld|DE|52.02|8.53|250|331
Asahikawa|JP|43.77|142.37|219|331
Partido de Morón|AR|-34.65|-58.62|54|331
Kendari|ID|-3.97|122.59|195|331
Wonju|KR|37.34|127.92|211|331
Lafia|NG|8.51|8.52|28|331
Nohadra|IQ|36.85|42.98|165|331
San Salvador|SV|13.70|-89.19|95|331
Kamarhati|IN|22.67|88.37|190|330
Territorio libre de Trieste|IT|45.68|13.75|283|330
São Vicente|BR|-23.97|-46.39|144|330
Hanam|KR|37.54|127.21|211|330
Ribeirão das Neves|BR|-19.77|-44.09|144|330
Damanhur|EG|31.05|30.47|12|330
Ciudad Obregón|MX|27.49|-109.94|105|329
Merangin|ID|-2.07|102.13|184|329
Partido de San Miguel|AR|-34.55|-58.70|54|329
Ganyá|AZ|40.68|46.36|167|329
Barisal|BD|22.70|90.37|176|328
Aral|CN|40.52|81.26|212|328
Nizhni Tagil|RU|57.92|59.97|225|328
Bunia|CD|1.57|30.25|32|328
Nantes|FR|47.22|-1.55|279|328
Bijapur|IN|16.82|75.72|190|327
Kōriyama|JP|37.40|140.36|219|327
Partido de José C. Paz|AR|-34.51|-58.78|54|327
Roodepoort|ZA|-26.16|27.87|22|326
Pucallpa|PE|-8.38|-74.55|110|326
Espoo|FI|60.21|24.66|261|326
Kōchi|JP|33.56|133.53|219|326
Mogalakwena|ZA|-23.83|28.67|22|325
Kuching|MY|1.56|110.34|193|325
Kaluga|RU|54.53|36.27|277|325
Bydgoszcz|PL|53.12|18.00|300|325
Adama|ET|8.55|39.27|2|324
Gondar|ET|12.60|37.47|2|324
Mekele|ET|13.50|39.48|2|324
Bonn|DE|50.74|7.10|255|324
Tebo|ID|-1.38|102.32|184|324
Atyrau|KZ|47.12|51.88|164|323
Córdoba|ES|37.89|-4.78|272|323
Vila Nova de Gaia|PT|41.13|-8.62|268|323
Vaughan|CA|43.83|-79.50|154|323
Kuantan Singingi|ID|-0.48|101.46|184|323
Varna|BG|43.21|27.91|290|323
Lexington|US|38.05|-84.46|128|323
Santa María|PH|14.82|120.96|196|323
Empat Lawang|ID|-3.75|103.00|184|322
Minna|NG|9.61|6.56|28|322
Camagüey|CU|21.38|-77.92|104|322
Departamento Guaymallén|AR|-32.90|-68.78|59|322
Bélgorod|RU|50.60|36.60|277|322
Camaçari|BR|-12.70|-38.32|69|322
Sukabumi|ID|-6.93|106.92|184|321
Stockton|US|37.96|-121.29|111|321
Wau|SS|7.70|27.98|23|321
Suzano|BR|-23.54|-46.31|144|320
Okene|NG|7.55|6.23|28|320
Mbizana|ZA|-30.95|29.85|22|320
Asan|KR|36.35|126.92|211|320
Nukus|UZ|42.46|59.60|210|320
Kaech'ŏn|KP|39.70|125.91|204|320
Mannheim|DE|49.49|8.47|255|320
Gitarama|RW|-2.08|29.75|26|319
Várzea Grande|BR|-15.65|-56.13|88|319
Mimika|ID|-4.54|136.57|185|319
Hafizabad|PK|32.07|73.68|188|319
Katsina|NG|12.99|7.60|28|318
Taubaté|BR|-23.03|-45.55|144|318
Corpus Christi|US|27.74|-97.40|82|318
Tanjung Jabung Barat|ID|-0.83|103.46|203|318
Puerto Moresby|PG|-9.48|147.15|333|317
Kira|UG|0.40|32.64|24|317
Puerto Princesa|PH|9.74|118.74|196|316
Naha|JP|26.21|127.68|219|316
Bari|IT|41.13|16.87|283|316
Thrissur|IN|10.52|76.21|190|316
Bor|SS|6.22|31.55|23|315
Cà Mau|VN|9.18|105.15|182|315
San Miguelito|PA|9.05|-79.50|131|315
Riverside|US|33.98|-117.37|111|315
Labuhanbatu Selatan|ID|1.98|100.10|203|315
Kasur|PK|31.12|74.45|188|315
Kabupatin Kotabaru|ID|-3.00|116.00|195|315
Bardhaman|IN|23.25|87.85|190|314
Silang|PH|14.23|120.97|196|313
Volzhski|RU|48.78|44.77|299|313
Jiayuguan|CN|39.81|98.29|212|313
San Salvador de Jujuy|AR|-24.19|-65.30|57|312
Jhelum|PK|32.93|73.73|188|312
Puerto Elizabeth|ZA|-33.96|25.60|22|312
Warri|NG|5.52|5.75|28|312
Sikka|ID|-8.62|122.21|195|312
Newark|US|40.74|-74.17|128|312
Saint Paul|US|44.94|-93.09|82|312
Ciudad de Santiago del Estero|AR|-27.78|-64.27|64|311
Guarujá|BR|-23.99|-46.26|144|311
Nizamabad|IN|18.67|78.09|190|311
Tapanuli Central|ID|1.90|98.67|203|311
Hail|SA|27.52|41.68|208|311
Purnia|IN|25.78|87.47|190|311
Limeira|BR|-22.56|-47.40|144|311
Jembrana|ID|-8.30|114.67|195|311
Smolensk|RU|54.78|32.05|277|310
Yokkaichi|JP|34.97|136.62|219|310
Montpellier|FR|43.61|3.88|279|310
Santa Ana|US|33.74|-117.88|111|310
Sarí|IR|36.57|53.06|217|310
Yahukimo|ID|-4.89|139.52|185|310
Macati|PH|14.56|121.02|196|310
Nyandeni|ZA|-31.45|28.95|22|310
Salónica|GR|40.64|22.94|248|310
Saransk|RU|54.18|45.18|294|309
Cincinnati|US|39.10|-84.51|128|309
Karlsruhe|DE|49.02|8.40|255|309
Tabora|TZ|-5.02|32.80|16|309
Greensboro|US|36.07|-79.79|128|309
Sariwŏn|KP|38.50|125.76|204|308
Irvine|US|33.68|-117.79|111|308
Hisar|IN|29.15|75.74|190|307
Graz|AT|47.07|15.44|297|307
Mabalácat|PH|15.22|120.58|196|307
Kasugai|JP|35.25|136.97|219|306
Münster|DE|51.96|7.63|250|306
Puerto La Cruz|VE|10.22|-64.62|79|306
Matadi|CD|-5.82|13.48|27|306
Parauapebas|BR|-6.07|-49.90|53|306
Tanah Bumbu|ID|-3.48|115.95|195|306
Durham|US|35.99|-78.90|128|306
Kaunas|LT|54.90|23.93|298|305
Batang Hari|ID|-1.71|103.26|184|305
Ombadja|AO|-16.70|14.89|31|305
Kashan|IR|33.99|51.44|217|304
Ngquza Hill|ZA|-32.17|28.58|22|303
Barito Kuala|ID|-2.98|114.77|195|303
Konawe Meridional|ID|-3.41|122.02|195|303
Akita|JP|39.72|140.10|219|303
Pittsburgh|US|40.44|-80.00|128|303
Kurume|JP|33.32|130.51|219|303
Zaqaziq|EG|30.57|31.50|12|303
Palmas|BR|-10.18|-48.33|53|303
Valladolid|ES|41.65|-4.73|272|303
Mesuji|ID|-4.04|105.40|184|303
Augsburgo|DE|48.37|10.90|255|302
San Luis|US|38.63|-90.20|82|302
San Bernardo|CL|-33.60|-70.72|142|301
Armenia|CO|4.54|-75.67|75|301
Popayán|CO|2.45|-76.61|75|301
Kurgán|RU|55.44|65.34|225|301
Sumba Sudoccidental|ID|-9.56|119.09|195|301
Resistencia|AR|-27.45|-58.99|64|301
San Pablo|PH|14.07|121.33|196|300
Awasa|ET|7.05|38.47|2|300
Tágum|PH|7.45|125.81|196|300
Barrancabermeja|CO|7.07|-73.85|75|300
Al Raqa|SY|35.95|39.01|175|300
Chakwal|PK|32.93|72.86|188|300
Akashi|JP|34.64|135.00|219|300
Afyonkarahisar|TR|38.76|30.54|263|300
Kabwe|ZM|-14.43|28.45|33|299
Bahía Blanca|AR|-38.72|-62.27|54|299
Yanbu|SA|24.09|38.06|208|299
Pontianak|ID|0.25|109.17|203|298
Oruro|BO|-17.97|-67.12|109|298
Naŷrán|SA|17.49|44.13|208|298
Gatineau|CA|45.48|-75.65|154|298
Toshima|JP|35.73|139.72|219|298
Ar Ramtha|JO|32.56|36.01|160|298
Yangsan|KR|35.34|129.04|211|298
Manama|BH|26.22|50.58|166|298
Partido de San Isidro|AR|-34.47|-58.50|54|297
Temara|MA|33.92|-6.91|13|297
Bangka|ID|-1.90|105.88|203|297
Malabo|GQ|3.75|8.77|34|297
Valparaíso|CL|-33.05|-71.62|142|297
Catania|IT|37.50|15.09|283|296
Cumilla|BD|23.45|91.20|176|296
Sorong|ID|-0.88|131.26|185|296
Vigo|ES|42.24|-8.73|272|296
São José|BR|-27.61|-48.63|144|296
Rufisque|SN|14.71|-17.27|15|295
Durán|EC|-2.17|-79.83|101|295
Las Condes|CL|-33.42|-70.58|142|295
Lampung Occidental|ID|-5.15|104.19|184|295
Divo|CI|5.84|-5.36|0|295
Siliguri|IN|26.72|88.42|190|295
Bailundo|AO|-12.20|15.86|31|294
Rangpur|BD|25.75|89.25|176|294
Masaka|UG|-0.33|31.73|24|294
Beni Suef|EG|29.07|31.08|12|294
Estrasburgo|FR|48.57|7.75|279|294
Aizawl|IN|23.73|92.72|190|293
Bally|IN|22.65|88.34|190|293
Nizhnevártovsk|RU|60.94|76.59|220|293
Talatona|AO|-8.92|13.18|31|293
Gandhinagar|IN|23.22|72.65|190|292
Grozni|RU|43.31|45.70|247|292
Farrukhabad|IN|27.39|79.58|190|291
Anchorage|US|61.22|-149.89|50|291
Bergen|NO|60.39|5.32|278|291
Lincoln|US|40.81|-96.68|82|291
Marabá|BR|-5.37|-49.12|53|291
Luwu Oriental|ID|-2.53|121.12|195|291
Batna|DZ|35.55|6.17|3|291
Morioka|JP|39.75|141.27|219|291
Białystok|PL|53.13|23.17|300|290
San Miguel Centro|SV|13.48|-88.18|95|290
Çorlu|TR|41.16|27.80|263|290
Bata|GQ|1.86|9.77|34|290
Nias del Sur|ID|0.58|97.78|184|290
Karimnagar|IN|18.44|79.13|190|290
Hospitalet de Llobregat|ES|41.36|2.10|272|290
Cotia|BR|-23.60|-46.92|144|289
Mawlamyaing|MM|16.48|97.63|224|289
Eldoret|KE|0.52|35.28|40|289
Nottingham|GB|52.95|-1.15|270|289
Neuquén|AR|-38.95|-68.06|63|289
Al-Ma'ṣarah|EG|29.91|31.29|12|289
Ferganá|UZ|40.39|71.79|215|289
Donggala|ID|-0.69|119.73|195|289
Wiesbaden|DE|50.08|8.24|255|289
Sétif|DZ|36.19|5.41|3|288
Ichalkaranji|IN|16.70|74.47|190|288
Punto Fijo|VE|11.72|-70.18|79|288
Tirupati|IN|13.65|79.42|190|287
Pathein|MM|16.77|94.73|224|287
Meguro|JP|35.64|139.70|219|287
Cherníhiv|UA|51.49|31.29|267|287
Sincelejo|CO|9.30|-75.40|75|287
Cluj-Napoca|RO|46.77|23.59|253|287
Songea|TZ|-10.68|35.65|16|286
El Fasher|SD|13.63|25.35|25|286
Tacna|PE|-18.06|-70.25|110|286
Juazeiro do Norte|BR|-7.21|-39.31|96|286
Yangju|KR|37.79|127.05|211|286
San Cristóbal|VE|7.77|-72.23|79|286
Bathinda|IN|30.21|74.95|190|286
Jalna|IN|19.83|75.88|190|286
Gravataí|BR|-29.94|-50.99|144|286
Plano|US|33.05|-96.75|82|285
Foz do Iguaçu|BR|-25.54|-54.59|77|285
Bolton|GB|53.58|-2.43|270|285
Yoshkar-Olá|RU|56.63|47.90|266|285
Santa Maria|BR|-29.68|-53.81|144|285
San Juan Sacatepéquez|GT|14.72|-90.64|100|285
Makhuduthamaga|ZA|-24.75|29.75|22|284
Pyongsong|KP|39.25|125.85|204|284
Liubliana|SI|46.05|14.51|269|284
Fukushima|JP|37.76|140.47|219|284
M'Bour|SN|14.41|-16.96|15|284
Pegu|MM|17.34|96.50|224|284
Delmas|HT|18.55|-72.30|134|284
Ibaraki|JP|34.82|135.57|219|284
Poltava|UA|49.59|34.55|267|283
Ostrava|CZ|49.84|18.29|281|283
Satna|IN|24.60|80.83|190|283
Haifa|IL|32.82|35.00|186|283
Temuco|CL|-38.74|-72.59|142|282
Ica|PE|-14.07|-75.73|110|282
Partido de Vicente López|AR|-34.52|-58.48|54|282
La Vega|DO|19.22|-70.53|143|282
Khanewal|PK|30.30|71.93|188|282
Aceh Tamiang|ID|4.27|97.87|203|282
Chuncheon|KR|37.87|127.73|211|282
Adapazarı|TR|40.78|30.40|263|281
İnegöl|TR|40.08|29.51|263|281
Takalar|ID|-5.42|119.58|195|281
Bengkayang|ID|1.07|109.66|203|280
Drakenstein|ZA|-33.50|19.00|22|280
Bujará|UZ|39.77|64.43|210|280
Volta Redonda|BR|-22.52|-44.10|144|280
Sumbe|AO|-11.21|13.84|31|280
Mingora|PK|34.77|72.36|188|280
Caála|AO|-12.85|15.55|31|280
Karo|ID|3.12|98.30|203|279
Tana Toraja|ID|-3.17|119.75|195|279
Jinja|UG|0.44|33.21|24|279
Jersón|UA|46.64|32.62|288|279
Tapanuli Septentrional|ID|2.00|99.07|203|279
Petrópolis|BR|-22.50|-43.18|144|279
Mamuju|ID|-2.68|118.89|195|279
Steve Tshwete|ZA|-25.83|29.58|22|279
Mytishchi|RU|55.92|37.73|277|279
Barasat|IN|22.72|88.48|190|278
Búfalo|US|42.89|-78.88|128|278
Katowice|PL|50.25|19.00|300|278
Pematangsiantar|ID|2.96|99.06|203|278
Gwangmyeong|KR|37.48|126.87|211|278
Sunderland|GB|54.90|-1.38|270|277
Sterlitamak|RU|53.62|55.96|284|277
Mbhashe|ZA|-32.12|28.58|22|277
Brighton & Hove|GB|50.83|-0.15|270|277
Gagnoa|CI|6.13|-5.93|0|277
Dire Dawa|ET|9.58|41.87|2|277
Flores Oriental|ID|-8.34|122.99|195|277
Itagüí|CO|6.17|-75.61|75|277
KwaDukuza|ZA|-29.45|31.22|22|277
Embu das Artes|BR|-23.65|-46.85|144|277
Juliaca|PE|-15.49|-70.13|110|276
Posadas|AR|-27.37|-55.90|54|276
Chandler|US|33.30|-111.84|133|276
Sarajevo|BA|43.86|18.41|286|276
Chula Vista|US|32.63|-117.05|111|275
Kızıltepe|TR|37.19|40.59|263|275
San Cristóbal|DO|18.42|-70.13|143|275
Gunsan|KR|35.98|126.71|211|275
Qarshi|UZ|38.87|65.80|210|275
Ende|ID|-8.84|121.66|195|275
Jmelnitski|UA|49.42|27.00|267|274
Bengkulu del Norte|ID|-3.33|102.05|184|274
Ratlam|IN|23.32|75.07|190|274
Yeosu|KR|34.76|127.66|211|274
Taboão da Serra|BR|-23.60|-46.75|144|274
Oporto|PT|41.15|-8.61|268|273
Maryino|RU|55.65|37.74|277|273
Haeju|KP|38.03|125.72|204|273
Tsu|JP|34.72|136.51|219|273
Imperatriz|BR|-5.53|-47.48|53|273
Sfax|TN|34.74|10.76|48|273
Los Alcarrizos|DO|18.52|-70.02|143|273
Soubré|CI|5.78|-6.59|0|273
Gante|BE|51.05|3.73|252|273
Dairi|ID|2.87|98.23|203|272
Amboim|AO|-10.85|14.37|31|272
Iași|RO|47.16|27.59|253|272
Kyzylorda|KZ|44.85|65.50|207|271
Paraná|AR|-31.73|-60.53|56|271
Southampton|GB|50.91|-1.40|270|271
Toledo|US|41.65|-83.54|128|271
Mito|JP|36.37|140.47|219|271
Sumida|JP|35.71|139.80|219|271
Iksan|KR|35.94|126.95|211|271
Tabou|CI|4.42|-7.35|0|270
Gunpo|KR|37.37|126.95|211|270
Talcahuano|CL|-36.71|-73.11|142|270
Gijón|ES|43.53|-5.68|272|270
Madison|US|43.07|-89.38|82|270
Cherkasy|UA|49.44|32.06|267|270
Malolos|PH|14.84|120.81|196|270
Çorum|TR|40.55|34.95|263|270
Binjai|ID|3.60|98.49|203|269
Durg|IN|21.19|81.28|190|269
Turbat|PK|26.00|63.05|188|269
Rejang Lebong|ID|-3.43|102.72|184|269
Elias Motsoaledi|ZA|-25.17|29.58|22|268
Imfal|IN|24.82|93.95|190|268
Ichihara|JP|35.50|140.12|219|268
Shibin el-Kom|EG|30.55|31.00|12|268
Plymouth|GB|50.37|-4.14|270|268
Ruili|CN|24.01|97.86|212|268
Maradi|NE|13.50|7.10|42|267
Mönchengladbach|DE|51.20|6.43|255|267
Floridablanca|CO|7.07|-73.10|75|267
Anantapur|IN|14.68|77.60|190|267
Adıyaman|TR|37.76|38.28|263|267
Enoch Mgijima|ZA|-32.01|26.26|22|267
Latur|IN|18.40|76.58|190|267
Kütahya|TR|39.42|29.98|263|267
San Marcos|HT|19.12|-72.70|134|267
Governador Valadares|BR|-18.85|-41.95|144|267
Gelsenkirchen|DE|51.51|7.09|255|266
Saskatoon|CA|52.14|-106.66|151|266
Sumaré|BR|-22.82|-47.27|144|266
Nagaoka|JP|37.45|138.86|219|266
Djelfa|DZ|34.67|3.25|3|266
Sumy|UA|50.91|34.80|267|266
Coro|VE|11.39|-69.68|79|266
Chernivetsi|UA|48.29|25.93|267|265
Suncheon|KR|34.95|127.49|211|265
Antsirabe|MG|-19.87|47.03|303|265
Yao|JP|34.63|135.60|219|265
Olóngapo|PH|14.83|120.28|196|265
Taunggyi|MM|20.78|97.04|224|265
Gyeongsan|KR|35.82|128.73|211|265
Dezful|IR|32.38|48.41|217|265
Mossoró|BR|-5.19|-37.34|96|265
Formosa|AR|-26.18|-58.18|64|264
Mbarara|UG|-0.61|30.66|24|264
Nishapur|IR|36.21|58.80|217|264
Milton Keynes|GB|52.03|-0.77|270|264
Reno|US|39.53|-119.81|111|264
Tapanuli Selatan|ID|1.52|99.30|203|264
Dumai|ID|1.67|101.45|203|264
Itajaí|BR|-26.91|-48.66|144|264
Dourados|BR|-22.22|-54.81|77|264
Fort Wayne|US|41.08|-85.14|106|264
Talísay|PH|10.25|123.83|196|264
Rondonópolis|BR|-16.47|-54.64|88|264
Constanza|RO|44.18|28.65|253|264
Aquisgrán|DE|50.78|6.08|255|264
Marilao|PH|14.76|120.95|196|264
Yalalabad|AF|34.43|70.45|187|263
Tumshuke|CN|39.87|79.07|212|263
Nawabshah|PK|26.24|68.41|188|263
Fuchū|JP|35.67|139.48|219|263
Padang Lawas Septentrional|ID|1.46|99.67|203|263
Jayawijaya|ID|-4.08|139.08|185|263
El Aaiún|MA|27.15|-13.20|13|263
Matala|AO|-14.73|15.04|31|263
North Las Vegas|US|36.20|-115.12|111|263
Wollongong|AU|-34.43|150.88|244|262
Chiayi|TW|23.48|120.45|214|262
Zhitómir|UA|50.25|28.66|267|262
Longueuil|CA|45.51|-73.44|154|262
Fukui|JP|36.06|136.22|219|261
Gilgit|PK|35.92|74.31|188|261
Arrah|IN|25.56|84.67|190|261
Bangli|ID|-8.28|115.33|195|261
Hamburgo-Altona|DE|53.55|9.93|250|261
Heroica Nogales|MX|31.33|-110.95|105|261
Viamão|BR|-30.08|-51.02|144|261
Vitoria|ES|42.85|-2.67|272|261
Kakogawa|JP|34.76|134.84|219|261
Minato|JP|35.66|139.75|219|260
Novi Sad|RS|45.26|19.83|249|260
Kingston upon Hull|GB|53.74|-0.33|270|260
Marahui|PH|8.00|124.28|196|260
Kotri|PK|25.37|68.31|188|259
Tacloban|PH|11.24|125.00|196|259
Misurata|LY|32.38|15.09|47|259
Aydin|TR|37.85|27.85|263|259
Kostanái|KZ|53.21|63.62|206|259
Sreepur|BD|24.20|90.48|176|259
Taloqan|AF|36.74|69.53|187|259
Manta|EC|-0.95|-80.72|101|259
Saint Louis|SN|16.03|-16.50|15|259
San Petersburgo|US|27.77|-82.64|128|258
Stoke-on-Trent|GB|53.00|-2.18|270|258
Andulo|AO|-11.49|16.70|31|258
Mymensingh|BD|24.75|90.42|176|258
Hiratsuka|JP|35.34|139.35|219|258
Annaba|DZ|36.90|7.77|3|257
Winston-Salem|US|36.10|-80.26|128|257
Lubbock|US|33.59|-101.84|82|257
Kitchener|CA|43.45|-80.48|154|257
Jórlivka|UA|48.33|38.09|288|257
Irving|US|32.81|-96.95|82|257
Partido de Escobar|AR|-34.35|-58.77|54|256
Indaiatuba|BR|-23.09|-47.22|144|256
Bloemfontein|ZA|-29.10|26.22|22|256
Greater Giyani|ZA|-23.36|30.90|22|256
Juazeiro|BR|-9.41|-40.50|69|256
Nonthaburi|TH|13.87|100.52|168|256
Sinjai|ID|-5.20|120.15|195|256
Derby|GB|52.92|-1.48|270|255
Verona|IT|45.44|10.99|283|255
Tampere|FI|61.50|23.76|261|255
Laredo|US|27.51|-99.51|82|255
Kuala Terengganu|MY|5.33|103.14|192|255
Sol Plaatje|ZA|-28.74|24.51|22|255
San Pedro Carchá|GT|15.48|-90.31|100|255
Moçâmedes|AO|-15.20|12.15|31|255
Chingola|ZM|-12.54|27.87|33|255
Tambov|RU|52.72|41.45|287|255
Turmero|VE|10.23|-67.48|79|255
Tokushima|JP|34.07|134.55|219|255
São Carlos|BR|-22.02|-47.89|144|254
Gregorio de Laferrere|AR|-34.75|-58.58|54|254
Araraquara|BR|-21.79|-48.18|144|253
Palhoça|BR|-27.64|-48.67|144|253
Manggarai Occidental|ID|-8.64|119.88|195|253
Pasaman|ID|0.17|100.12|184|253
Aksaray|TR|38.37|34.03|263|253
Manavgat|TR|36.79|31.44|263|253
Quena|EG|26.17|32.72|12|253
Navotas|PH|14.67|120.94|196|253
Shimonoseki|JP|33.96|130.94|219|253
Brunswick|DE|52.27|10.52|250|253
Narnaul|IN|28.04|76.11|190|253
Ongole|IN|15.50|80.05|190|253
Kokand|UZ|40.53|70.94|215|253
Parnamirim|BR|-5.92|-35.26|138|253
Meiktila|MM|20.88|95.86|224|253
Mnquma|ZA|-32.32|28.13|22|252
Bharatpur|IN|27.22|77.49|190|252
Osmaniye|TR|37.08|36.25|263|252
Begusarai|IN|25.42|86.13|190|252
Kediri|ID|-7.81|112.00|184|252
Kanggye|KP|40.97|126.60|204|252
Hakodate|JP|41.77|140.73|219|252
Kiel|DE|54.32|10.14|250|252
Alejandreta|TR|36.59|36.17|263|252
La Coruña|ES|43.37|-8.40|272|252
Soppeng|ID|-4.35|119.88|195|252
Sōka|JP|35.83|139.81|219|251
Higüey|DO|18.62|-68.71|143|251
Tulang Bawang Occidental|ID|-4.44|105.04|184|251
Upsala|SE|59.87|17.63|291|251
Wolverhampton|GB|52.58|-2.13|270|251
Faluya|IQ|33.35|43.78|165|251
Timișoara|RO|45.76|21.23|253|251
Santa Ana|SV|13.99|-89.56|95|251
La Paz|MX|24.15|-110.31|119|250
Rayy|IR|35.60|51.43|217|250
Unaizah|SA|26.08|43.99|208|250
Mariúpol|UA|47.13|37.56|288|250
Valera|VE|9.32|-70.60|79|250
Al Baida|LY|32.76|21.75|47|250
Nueva Delhi|IN|28.61|77.21|190|250
Sri Ganganagar|IN|29.92|73.88|190|250
Venecia|IT|45.44|12.33|283|250
Rishon LeZion|IL|31.95|34.80|186|250
Dr JS Moroka|ZA|-25.08|28.83|22|250
San Francisco de Campeche|MX|19.84|-90.54|120|250
Manzhouli|CN|49.59|117.45|212|249
Palangkaraya|ID|-2.21|113.92|203|249
Chesapeake|US|36.77|-76.29|128|249
Geoje|KR|34.85|128.59|211|249
Colombo|BR|-25.29|-49.22|144|249
Manggarai Oriental|ID|-8.75|120.61|195|249
Burnaby|CA|49.25|-122.95|156|249
Hortolândia|BR|-22.86|-47.22|144|249
Portsmouth|GB|50.81|-1.09|270|248
Glendale|US|33.58|-112.20|133|248
Vantaa|FI|60.29|25.04|261|248
Mérida|VE|8.57|-71.18|79|248
Sibu|MY|2.30|111.82|193|248
Beykoz|TR|41.12|29.11|263|248
Timor Centroseptentrional|ID|-9.45|124.48|195|248
Isparta|TR|37.77|30.55|263|248
Americana|BR|-22.74|-47.33|144|248
Santa Clara|CU|22.41|-79.95|104|247
Chemnitz|DE|50.83|12.92|250|247
Yamagata|JP|38.26|140.34|219|247
Khomeini Shahr|IR|32.69|51.54|217|247
Tsukuba|JP|36.08|140.08|219|247
Macaé|BR|-22.37|-41.79|144|246
Hulu Central|ID|-2.58|115.39|195|246
Louisville|US|38.26|-85.75|108|246
Garland|US|32.91|-96.64|82|246
Gyeongju|KR|35.85|129.22|211|245
Águas Lindas de Goiás|BR|-15.76|-48.28|88|245
Rivne|UA|50.62|26.25|267|245
Gdynia|PL|54.52|18.54|300|245
Baranagar|IN|22.64|88.37|190|245
São José de Ribamar|BR|-2.56|-44.05|72|245
Magdeburgo|DE|52.13|11.64|250|244
Portoviejo|EC|-1.05|-80.45|101|244
Abaqulusi|ZA|-27.77|30.80|22|244
Fuji|JP|35.16|138.68|219|244
Eindhoven|NL|51.43|5.48|245|244
Sabzevar|IR|36.21|57.68|217|244
Bahir Dar|ET|11.59|37.39|2|243
Myitkyina|MM|25.39|97.39|224|243
Tuy Hòa|VN|13.09|109.31|182|243
Sasebo|JP|33.18|129.72|219|243
Cascaes|PT|38.70|-9.42|268|243
Biratnagar|NP|26.48|87.28|189|243
Halmahera Meridional|ID|-0.40|127.91|195|242
Chigasaki|JP|35.33|139.40|219|242
Kahama|TZ|-3.84|32.60|16|242
Al-Muqaṭṭam|EG|30.01|31.28|12|242
Man|CI|7.41|-7.55|0|242
Sete Lagoas|BR|-19.47|-44.25|144|242
Ciudad de Colón|PA|9.36|-79.90|131|242
Scottsdale|US|33.49|-111.93|133|241
Cibinong|ID|-6.49|106.84|184|241
Sigi|ID|-1.39|119.97|195|241
Kotawaringin Occidental|ID|-2.40|111.73|203|241
Nizhnekamsk|RU|55.63|51.82|294|241
Düzce|TR|40.84|31.16|263|241
Marília|BR|-22.21|-49.95|144|241
Tarapoto|PE|-6.48|-76.37|110|240
São Leopoldo|BR|-29.76|-51.15|144|240
Chōfu|JP|35.65|139.54|219|240
Jacareí|BR|-23.30|-45.97|144|240
Anju-si|KP|39.62|125.67|204|240
Andimeshk|IR|32.47|48.35|217|240
Bunkyō|JP|35.71|139.75|219|240
Taganrog|RU|47.23|38.90|299|240
Paser|ID|-1.44|116.24|195|240
Hunchun|CN|42.87|130.36|212|239
Yamato|JP|35.49|139.46|219|239
Matsumoto|JP|36.24|137.97|219|239
Chimoio|MZ|-19.12|33.45|35|239
Nyingchi|CN|29.66|94.36|212|239
Osan|KR|37.15|127.07|211|239
Arlington|US|38.88|-77.10|128|239
Ormoc|PH|11.01|124.61|196|239
Cabo Frío|BR|-22.88|-42.02|144|238
Poso|ID|-1.40|120.75|195|238
Friburgo de Brisgovia|DE|47.99|7.85|255|238
Lille|FR|50.63|3.06|279|238
Ivano-Frankivsk|UA|48.92|24.71|267|238
Groninga|NL|53.22|6.57|245|238
González Catán|AR|-34.77|-58.65|54|238
Brașov|RO|45.65|25.61|253|238
Amol|IR|36.47|52.35|217|238
Tokchon|KP|39.76|126.31|204|237
Karimun|ID|0.81|103.42|203|237
Loures|PT|38.83|-9.17|268|237
Naic|PH|14.32|120.77|196|237
Mirpur Khas|PK|25.53|69.01|188|237
Enrekang|ID|-3.50|119.87|195|237
Centurion|ZA|-25.86|28.19|22|237
Petaj Tikva|IL|32.08|34.88|186|236
Abha|SA|18.22|42.50|208|236
Menia|EG|28.08|30.75|12|236
Jerusalén Este|PS|31.78|35.23|181|236
Gaborone|BW|-24.66|25.91|20|236
Novo Hamburgo|BR|-29.68|-51.13|144|236
Oral|KZ|51.22|51.37|201|236
Boise|US|43.61|-116.24|76|236
El-Yadida|MA|33.23|-8.52|13|236
Batumi|GE|41.65|41.64|216|236
Zinder|NE|13.80|8.99|42|236
Ganda|AO|-13.02|14.63|31|235
Uluberia|IN|22.47|88.11|190|235
Banda Aceh|ID|5.55|95.32|203|235
Shibuya|JP|35.66|139.70|219|235
Uvira|CD|-3.40|29.14|32|235
Bayamo|CU|20.38|-76.64|104|235
Georgetown|GY|6.81|-58.15|102|235
Boruyerd|IR|33.90|48.75|217|235
Arapiraca|BR|-9.75|-36.65|113|235
Petrozavodsk|RU|61.78|34.35|277|235
Miri|MY|4.41|114.01|193|235
Maracanaú|BR|-3.88|-38.62|96|235
Kasulu|TZ|-4.58|30.10|16|234
Departamento Las Heras|AR|-32.85|-68.82|59|234
Kapuas Hulu|ID|0.82|112.77|203|234
Porto Novo|BJ|6.48|2.62|45|234
Craiova|RO|44.33|23.82|253|234
Granada|ES|37.17|-3.60|272|234
Padang Lawas|ID|1.13|99.81|203|234
Toraja Septentrional|ID|-2.93|119.79|195|234
Bo|SL|7.96|-11.74|19|234
Tarrasa|ES|41.56|2.01|272|233
Anyang|KR|37.39|126.93|211|233
Sumba Oriental|ID|-9.88|120.25|195|233
Ipswich|AU|-27.62|152.77|238|233
Kigoma|TZ|-4.88|29.63|16|232
Okara|PK|30.81|73.46|188|232
Mandi Bahauddin|PK|32.59|73.49|188|232
Saga|JP|33.26|130.30|219|232
Talca|CL|-35.43|-71.67|142|232
Beni|CD|0.49|29.47|32|232
Kerinci|ID|-1.94|101.34|184|232
Choloma|HN|15.61|-87.95|152|232
Santa Luzia|BR|-19.77|-43.85|144|232
Badalona|ES|41.43|2.23|272|232
Abadán|IR|30.34|48.30|217|231
Rancagua|CL|-34.17|-70.74|142|231
Divinópolis|BR|-20.14|-44.88|144|231
Rennes|FR|48.11|-1.68|279|231
Matrah|OM|23.62|58.57|197|231
Türkmenabat|TM|39.10|63.57|163|231
Tabalong|ID|-2.16|115.38|195|231
Krefeld|DE|51.33|6.57|255|231
Fremont|US|37.55|-121.99|111|231
Minahasa Meridional|ID|0.58|124.30|195|230
Singkawang|ID|0.90|108.98|203|230
Merca|SO|1.72|44.77|38|230
Sijunjung|ID|-0.70|100.98|184|230
Pali|IN|25.77|73.32|190|230
Windsor|CA|42.32|-83.04|154|230
Ordu|TR|40.98|37.88|263|229
Spokane|US|47.66|-117.42|111|229
Kasukabe|JP|35.98|139.75|219|229
Bojnord|IR|37.47|57.33|217|229
Uşak|TR|38.68|29.40|263|229
Envigado|CO|6.17|-75.58|75|229
Vizianagaram|IN|18.12|83.42|190|229
Santa Clarita|US|34.39|-118.54|111|229
Cobán|GT|15.48|-90.37|100|229
Phan Thiet|VN|10.94|108.16|182|229
Guantánamo|CU|20.14|-75.21|104|228
Magé|BR|-22.65|-43.04|144|228
Lombok Septentrional|ID|-8.35|116.15|195|228
Mecabayan|PH|14.73|120.97|196|228
Neyagawa|JP|34.77|135.63|219|228
Nasáu|BS|25.08|-77.34|127|228
Trece Mártires|PH|14.28|120.87|196|228
Trípoli|LB|34.44|35.83|170|228
Ipatinga|BR|-19.47|-42.54|144|228
Tilburg|NL|51.56|5.09|245|228
Baton Rouge|US|30.45|-91.18|82|227
Pristina|XK|42.67|21.17|249|227
Turkestan|KZ|43.30|68.27|207|227
Kamianské|UA|48.52|34.61|267|227
Santo Tomás|PH|14.08|121.18|196|227
Ageo|JP|35.98|139.59|219|227
Richmond|US|37.54|-77.44|128|227
Tolikara|ID|-3.47|138.62|185|227
Regina|CA|50.45|-104.61|139|226
Melawi|ID|-0.34|111.70|203|226
Halle|DE|51.48|11.97|250|226
Chilpancingo de los Bravo|MX|17.55|-99.50|121|226
Rio Verde|BR|-17.80|-50.93|77|226
Presidente Prudente|BR|-22.13|-51.39|77|226
Padang Sidempuan|ID|1.37|99.27|203|226
San Lorenzo|PY|-25.34|-57.51|67|225
Sabadell|ES|41.55|2.11|272|225
Ternópil|UA|49.57|25.60|267|225
Nadiad|IN|22.70|72.87|190|225
Toamasina|MG|-18.16|49.41|303|225
Daura|NG|13.03|8.32|28|225
Mutare|ZW|-18.97|32.67|21|225
Carlos Manuel de Céspedes|CU|21.58|-78.28|104|224
Niğde|TR|37.97|34.68|263|224
Itaboraí|BR|-22.75|-42.86|144|224
Puerto Vallarta|MX|20.64|-105.22|70|224
Takarazuka|JP|34.80|135.36|219|224
Chapecó|BR|-27.10|-52.62|144|224
Oviedo|ES|43.36|-5.85|272|224
Maguncia|DE|50.00|8.27|255|224
Toluca de Lerdo|MX|19.29|-99.65|121|224
Atsugi|JP|35.44|139.36|219|224
Sinop|BR|-11.86|-55.50|88|224
Paramaribo|SR|5.87|-55.17|132|224
Ilhéus|BR|-14.79|-39.05|69|224
Valencia|PH|7.90|125.09|196|224
Bushehr|IR|28.97|50.84|217|224
Itapevi|BR|-23.55|-46.93|144|223
Probolinggo|ID|-7.75|113.22|184|223
uMlalazi|ZA|-28.88|31.47|22|223
Hialeah|US|25.86|-80.29|128|223
Thanjavur|IN|10.79|79.14|190|223
Ji'an|CN|41.12|126.18|212|223
Ōta|JP|36.29|139.38|219|223
Hachinohe|JP|40.51|141.49|219|223
Nóvgorod|RU|58.52|31.28|277|223
Petropavl|KZ|54.86|69.14|206|223
Riohacha|CO|11.54|-72.91|75|223
Cork|IE|51.90|-8.47|258|222
Dili|TL|-8.55|125.58|177|222
Košice|SK|48.72|21.25|251|222
Engels|RU|51.50|46.12|287|222
San Bernardino|US|34.10|-117.29|111|222
Myeik|MM|12.44|98.60|224|222
Jacmel|HT|18.23|-72.53|134|222
Katni|IN|23.84|80.39|190|222
Golmud|CN|36.40|94.90|212|222
Gueckedou|GN|8.57|-10.13|14|222
Susa|TN|35.83|10.63|48|222
Cartagena|ES|37.60|-0.98|272|221
Pakpattan|PK|30.35|73.40|188|221
Luziânia|BR|-16.25|-47.95|144|221
Tanga|TZ|-5.07|39.10|16|221
Changhua|TW|24.07|120.53|214|221
Duékoué|CI|6.73|-7.34|0|221
Sambhal|IN|28.59|78.57|190|221
San Felipe|VE|10.34|-68.75|79|221
Menemen|TR|38.60|27.08|263|221
La Plata|AR|-34.93|-57.95|54|220
Asdod|IL|31.80|34.65|186|220
Thatta|PK|24.75|67.92|188|220
Khobar|SA|26.30|50.22|208|220
Kropyvnytsky|UA|48.51|32.27|267|220
Tanjung Jabung Timur|ID|-1.13|103.62|203|220
Lauro de Freitas|BR|-12.89|-38.33|69|220
Matatiele|ZA|-30.34|28.81|22|219
Departamento Maipú|AR|-32.97|-68.77|59|219
Tacoma|US|47.25|-122.45|111|219
Yacobabad|PK|28.28|68.45|188|219
Sohar|OM|24.34|56.73|197|219
Tuluá|CO|4.08|-76.20|75|219
Shajty|RU|47.70|40.23|299|219
Siktivkar|RU|61.67|50.82|266|219
Zakho|IQ|37.14|42.68|165|219
Modesto|US|37.66|-120.99|111|218
Babylon|US|40.69|-73.33|128|218
Cabo de Santo Agostinho|BR|-8.29|-35.03|138|218
Greater Letaba|ZA|-23.51|30.27|22|218
Naihati|IN|22.89|88.42|190|218
Arakawa|JP|35.74|139.78|219|218
Galați|RO|45.43|28.06|253|218
Apapa|NG|6.45|3.36|28|218
Butembo|CD|0.13|29.30|32|218
Tapachula de Córdova y Ordóñez|MX|14.91|-92.26|120|218
Concepción|CL|-36.83|-73.05|142|218
Oulu|FI|65.01|25.47|261|217
Netanya|IL|32.33|34.86|186|217
Érfurt|DE|50.98|11.03|250|217
San Pedro de Macorís|DO|18.46|-69.31|143|217
Lübeck|DE|53.87|10.69|250|217
Alor Setar|MY|6.12|100.37|192|217
Arafat|MR|18.05|-15.97|43|217
Ayacucho|PE|-13.16|-74.22|110|216
Wellington|NZ|-41.29|174.78|315|216
Mesina|IT|38.19|15.55|283|216
Lutsk|UA|50.75|25.32|267|216
Stari Oskol|RU|51.30|37.84|277|216
Hebrón|PS|31.54|35.10|181|215
Marg‘ilon|UZ|40.47|71.72|215|215
Kremenchuk|UA|49.06|33.40|267|215
Inkosi Langalibalele|ZA|-28.93|29.89|22|215
San Rafael|AR|-34.62|-68.34|59|215
Huntsville|US|34.71|-86.59|82|215
Samawah|IQ|31.32|45.28|165|215
Ziguinchor|SN|12.59|-16.27|15|215
Cúa|VE|10.17|-66.88|79|215
Móstoles|ES|40.33|-3.87|272|215
Passo Fundo|BR|-28.26|-52.41|144|215
Almere|NL|52.38|5.23|245|215
Mokpo|KR|34.79|126.39|211|215
La Victoria|VE|10.23|-67.33|79|214
Hurgada|EG|27.26|33.81|12|214
Warnes|BO|-17.51|-63.16|109|214
Des Moines|US|41.59|-93.62|82|214
Sikasso|ML|11.32|-5.67|5|214
Bouaflé|CI|6.99|-5.74|0|214
Oakville|CA|43.45|-79.68|154|214
Dodoma|TZ|-6.18|35.75|16|214
Jerez de la Frontera|ES|36.70|-6.12|272|214
El Tigre|VE|8.89|-64.26|79|214
Munger|IN|25.38|86.47|190|213
Oberhausen|DE|51.47|6.85|255|213
Sidi Bel Abbes|DZ|35.20|-0.63|3|213
Tumaco|CO|1.81|-78.76|75|213
Braga|PT|41.53|-8.42|268|213
Mallawi|EG|27.73|30.84|12|213
Tenochtitlán|MX|19.43|-99.13|121|212
Maricá|BR|-22.92|-42.82|144|212
Dinajpur|BD|25.63|88.65|176|212
Kure|JP|34.25|132.57|219|212
Taitō|JP|35.71|139.78|219|212
Santa Cruz de Tenerife|ES|28.47|-16.25|229|212
Linz|AT|48.31|14.29|297|212
Departamento Capital|AR|-29.43|-66.85|58|212
La Rioja|AR|-29.41|-66.86|58|212
Menouf|EG|30.47|30.93|12|212
Criciúma|BR|-28.68|-49.37|144|211
Rochester|US|43.17|-77.61|128|211
Panabo|PH|7.30|125.68|196|211
Ginebra|CH|46.20|6.15|302|211
Chungju|KR|37.02|127.88|211|211
Cabancalán|PH|9.98|122.82|196|211
Legazpi|PH|13.13|123.73|196|211
Cartago|CO|4.75|-75.91|75|211
Isesaki|JP|36.31|139.20|219|210
Aalborg|DK|57.05|9.92|257|210
Angra dos Reis|BR|-23.01|-44.32|144|210
Ilesa|NG|7.63|4.75|28|210
Richmond|CA|49.17|-123.13|156|210
Tanauan|PH|14.08|121.15|196|210
Burutu|NG|5.35|5.52|28|210
Turku|FI|60.45|22.27|261|210
Castanhal|BR|-1.30|-47.92|72|209
Fayetteville|US|35.07|-78.92|128|209
Pamplona|ES|42.82|-1.65|272|209
Puerto Cabello|VE|10.47|-68.02|79|209
Padua|IT|45.41|11.87|283|209
Icheon|KR|37.28|127.44|211|209
Beerseba|IL|31.25|34.79|186|209
Belaya Tserkov|UA|49.80|30.12|267|209
Guarenas|VE|10.47|-66.54|79|209
Moreno Valley|US|33.94|-117.23|111|209
Araçatuba|BR|-21.21|-50.43|77|208
York|GB|53.95|-1.08|270|208
Fontana|US|34.10|-117.47|111|208
Ciudad-balneario de Anapa|RU|46.50|38.17|299|208
Zamora de Hidalgo|MX|19.98|-102.28|70|208
Quetzaltenango|GT|14.83|-91.52|100|208
Kharagpur|IN|22.33|87.32|190|208
Monywa|MM|22.11|95.14|224|207
Nishitōkyō|JP|35.73|139.54|219|207
Bishoftu|ET|8.75|38.98|2|207
Dindigul|IN|10.36|77.97|190|207
Kimch'aek|KP|40.67|129.20|204|207
Columbus|US|32.49|-84.94|128|207
San Luis|AR|-33.30|-66.34|63|207
Arroyo Naranjo|CU|23.04|-82.33|104|207
Gangneung|KR|37.76|128.90|211|207
Toledo|PH|10.38|123.65|196|207
Solihull|GB|52.41|-1.77|270|207
Damieta|EG|31.42|31.82|12|207
Shimla|IN|31.10|77.17|190|207
Worcester|US|42.27|-71.80|128|207
Pagadían|PH|7.83|123.44|196|206
Nacala|MZ|-14.55|40.68|35|206
English Bazar|IN|25.00|88.15|190|206
Amadora|PT|38.75|-9.23|268|206
Jan Yunis|PS|31.34|34.30|180|205
Ciudad de Armavir|RU|44.99|41.12|299|205
Qaem Shahr|IR|36.46|52.86|217|205
Rostock|DE|54.08|12.13|250|205
Port St. Lucie|US|27.28|-80.36|128|205
Częstochowa|PL|50.81|19.12|300|205
Córdoba|MX|18.89|-96.93|121|205
Biskra|DZ|34.85|5.73|3|205
Bingerville|CI|5.35|-3.90|0|205
El Arish|EG|31.13|33.80|12|204
Mpanda|TZ|-6.34|31.07|16|204
Charleroi|BE|50.42|4.44|252|204
Babruisk|BY|53.15|29.23|275|204
Coquimbo|CL|-29.95|-71.34|142|204
Boyeros|CU|23.01|-82.40|104|204
Tekirdağ|TR|40.98|27.52|263|204
Eluru|IN|16.71|81.10|190|204
Biryand|IR|32.87|59.22|217|204
La Guaira|VE|10.60|-66.93|79|204
Loja|EC|-3.99|-79.20|101|203
Burevala|PK|30.15|72.68|188|203
Nova Friburgo|BR|-22.28|-42.53|144|203
Alcalá de Henares|ES|40.48|-3.36|272|203
Deoghar|IN|24.48|86.70|190|203
Sobral|BR|-3.69|-40.34|96|203
Baure|NG|12.79|8.79|28|203
Almada|PT|38.68|-9.16|268|203
Cabo San Lucas|MX|22.89|-109.92|119|203
Little Rock|US|34.74|-92.29|82|203
Iringa|TZ|-7.77|35.69|16|202
Debrecen|HU|47.53|21.64|254|202
Luxor|EG|25.70|32.64|12|202
Mtubatuba|ZA|-28.29|32.29|22|202
Brescia|IT|45.54|10.22|283|202
Arica|CL|-18.48|-70.32|142|202
Las Tunas|CU|20.97|-76.95|104|202
Oxnard|US|34.19|-119.18|111|202
Jor|QA|25.77|51.32|205|202
Richmond Hill|CA|43.87|-79.44|154|202
Al Khoms|LY|32.65|14.26|47|202
Comodoro Rivadavia|AR|-45.87|-67.50|60|202
Koronadal|PH|6.50|124.85|196|202
Matsue|JP|35.47|133.05|219|202
Radom|PL|51.42|21.15|300|202
Lashkar Gah|AF|31.59|64.37|187|202
Partido de Ezeiza|AR|-34.83|-58.55|54|202
Río Claro|BR|-22.41|-47.56|144|201
Maroua|CM|10.59|14.32|18|201
Cajamarca|PE|-7.16|-78.52|110|201
Mai'adua|NG|13.19|8.21|28|201
Daşoguz|TM|41.82|59.98|163|201
Puri|IN|19.80|85.82|190|201
Soyo|AO|-6.13|12.37|31|201
Haldia|IN|22.03|88.06|190|201
Kamsar|GN|10.65|-14.62|14|201
Birmingham|US|33.52|-86.81|82|201
Aberdeen|GB|57.15|-2.10|270|201
Montgomery|US|32.37|-86.30|82|201
Huacho|PE|-11.11|-77.61|110|201
Yachiyo|JP|35.72|140.10|219|201
Frisco|US|33.14|-96.81|82|201
Amarillo|US|35.20|-101.85|82|200
Nagareyama|JP|35.86|139.90|219|200
Guacara|VE|10.23|-67.88|79|200
Basilea-Ciudad|CH|47.57|7.60|302|200
Río Cuarto|AR|-33.12|-64.35|63|200
Sidón|LB|33.56|35.38|170|200
Diez de Octubre|CU|23.09|-82.36|104|200
Parma|IT|44.80|10.33|283|200
Lahad Datu|MY|5.03|118.34|193|200
Umzimvubu|ZA|-30.78|29.02|22|200
Prato|IT|43.88|11.10|283|200
Grand Rapids|US|42.96|-85.67|92|199
Valparaíso de Goiás|BR|-16.07|-47.98|144|199
Khoy|IR|38.55|44.96|217|199
Trondheim|NO|63.44|10.40|278|199
Huntington Beach|US|33.69|-118.00|111|199
Juyand|TJ|40.28|69.63|179|199
Trieste|IT|45.65|13.77|283|199
Zauiya|LY|32.75|12.73|47|199
Itami|JP|34.78|135.40|219|199
Amroha|IN|28.90|78.47|190|198
Cachoeiro de Itapemirim|BR|-20.85|-41.11|144|198
Torún|PL|53.02|18.62|300|198
Seixal|PT|38.64|-9.11|268|198
Jozini|ZA|-27.43|32.07|22|198
Bilbeis|EG|30.42|31.57|12|198
Chakradharpur|IN|22.70|85.63|190|198
Bhiwani|IN|28.78|76.13|190|198
Odense|DK|55.40|10.39|257|197
Hobart|AU|-42.88|147.32|240|197
Tocuyito|VE|10.09|-68.09|79|197
Higashihiroshima|JP|34.43|132.74|219|197
Umzimkhulu|ZA|-30.26|29.92|22|197
La Ceiba|HN|15.78|-86.79|152|197
Overland Park|US|38.94|-94.68|82|197
Kodaira|JP|35.73|139.48|219|197
Rasŏn|KP|42.34|130.38|204|197
Kassel|DE|51.32|9.50|250|197
Masaya|NI|11.97|-86.10|114|197
Huánuco|PE|-9.93|-76.24|110|197
Ahmedpur East|PK|29.15|71.26|188|197
San Lorenzo|AR|-32.75|-60.73|54|197
Glendale|US|34.17|-118.25|111|197
Kusong|KP|39.98|125.25|204|197
Cox's Bazar|BD|21.58|92.02|176|196
Tallahassee|US|30.44|-84.28|128|196
Madhyamgram|IN|22.70|88.45|190|196
Grand Prairie|US|32.72|-97.02|82|196
Norwich|GB|52.63|1.29|270|196
Danlí|HN|14.03|-86.57|152|196
Burgas|BG|42.49|27.47|290|196
Viransehir|TR|37.23|39.77|263|196
Resovia|PL|50.04|22.00|300|196
Leganés|ES|40.33|-3.77|272|196
Hub|PK|25.03|66.88|188|196
Acarigua|VE|9.56|-69.20|79|196
Myawaddy|MM|16.69|98.51|224|196
Bruselas|BE|50.85|4.35|252|196
La Serena|CL|-29.90|-71.25|142|195
McKinney|US|33.20|-96.63|82|195
Lieja|BE|50.64|5.57|252|195
Suzuka|JP|34.88|136.58|219|195
Baharampur|IN|24.10|88.25|190|195
Departamento Godoy Cruz|AR|-32.92|-68.82|59|195
Ambala|IN|30.38|76.77|190|195
Chitato|AO|-7.34|20.82|31|195
Malaybalay|PH|8.16|125.13|196|195
Guanajuato|MX|21.02|-101.26|121|194
Tébessa|DZ|35.40|8.12|3|194
Mitaka|JP|35.68|139.56|219|194
Mohammédia|MA|33.68|-7.38|13|194
Jolón|IL|32.02|34.77|186|194
San Fernando de Apure|VE|7.89|-67.47|79|194
Ilam|IR|33.64|46.42|217|194
Cabo Coral|US|26.63|-81.98|128|194
Peterborough|GB|52.57|-0.24|270|194
Suhag|EG|26.56|31.69|12|194
Bnei Brak|IL|32.08|34.83|186|194
Yamaguchi|JP|34.18|131.47|219|194
Bukan|IR|36.52|46.21|217|194
Getafe|ES|40.30|-3.72|272|193
Anseong|KR|37.01|127.28|211|193
Kumagaya|JP|36.15|139.39|219|193
Elche|ES|38.27|-0.70|272|193
Bago|PH|10.54|122.84|196|193
Hyesan|KP|41.40|128.18|204|193
Jalapa|GT|14.64|-89.99|100|193
Guanare|VE|9.04|-69.75|79|193
Sioux Falls|US|43.55|-96.73|82|193
Chishtian|PK|29.80|72.86|188|192
Nossa Senhora do Socorro|BR|-10.86|-37.13|113|192
Digos|PH|6.75|125.36|196|192
Río Grande|BR|-32.03|-52.10|144|192
Florencia|CO|1.61|-75.61|75|192
Pingtung|TW|22.68|120.49|214|192
Iquique|PE|-20.21|-70.15|110|191
Godoy Cruz|AR|-32.92|-68.83|59|191
Ciudad del Carmen|MX|18.64|-91.84|120|191
Gampaha|LK|7.09|80.00|174|191
Blida|DZ|36.47|2.83|3|191
Peoria|US|33.58|-112.24|133|191
Providence|US|41.82|-71.41|128|191
Vancouver|US|45.63|-122.67|111|191
Knoxville|US|35.96|-83.92|128|191
Lukanji|ZA|-32.09|26.94|22|191
Isidro Casanova|AR|-34.70|-58.58|54|191
Chibia|AO|-15.18|13.70|31|191
Calabozo|VE|8.92|-67.43|79|191
Hino|JP|35.67|139.40|219|191
Rangel|AO|-8.83|13.26|31|191
Akron|US|41.07|-81.52|128|190
Shahr-e Kord|IR|32.33|50.86|217|190
Mahbubnagar|IN|16.73|77.98|190|190
Lubao|PH|14.93|120.60|196|190
Cabo Haitiano|HT|19.75|-72.20|134|190
Pak Kret|TH|13.91|100.50|168|190
Ajlun|JO|32.33|35.75|160|190
Fuenlabrada|ES|40.28|-3.80|272|190
Mesquita|BR|-22.78|-43.43|144|190
Hagen|DE|51.36|7.47|255|190
Cape Coast|GH|5.10|-1.25|1|190
San Sebastián|ES|43.32|-1.98|272|190
Ngaoundere|CM|7.32|13.58|18|190
Potosí|BO|-19.59|-65.75|109|190
Mhlontlo|ZA|-31.15|28.87|22|189
Odawara|JP|35.26|139.15|219|189
Mkhondo|ZA|-26.55|29.17|22|189
Anjō|JP|34.94|137.07|219|189
Araure|VE|9.57|-69.22|79|189
Pinar del Río|CU|22.41|-83.67|104|189
Kenema|SL|7.88|-11.18|19|188
El Progreso|HN|15.40|-87.81|152|188
Bhuj|IN|23.25|69.67|190|188
Hasaka|SY|36.51|40.74|175|188
San Francisco de Macorís|DO|19.30|-70.25|143|188
Breda|NL|51.59|4.78|245|188
Oeiras|PT|38.70|-9.30|268|188
Kishiwada|JP|34.46|135.37|219|188
Iquique|CL|-20.21|-70.15|142|188
Pilsen|CZ|49.74|13.38|281|188
Dese|ET|11.13|39.63|2|188
Calbáyog|PH|12.07|124.59|196|188
Sorsogón|PH|12.97|124.01|196|188
Numazu|JP|35.10|138.86|219|188
México|PH|15.06|120.72|196|188
Shreveport|US|32.51|-93.76|82|188
Bournemouth|GB|50.72|-1.88|270|188
Tottori|JP|35.49|134.22|219|187
Alvorada|BR|-29.99|-51.08|144|187
Jōetsu|JP|37.15|138.24|219|187
San Diego|VE|10.26|-67.95|79|187
Kōfu|JP|35.66|138.57|219|187
Seles|AO|-11.40|14.30|31|187
Mobile|US|30.73|-88.05|82|187
Prizren|XK|42.23|20.74|249|187
Kırıkkale|TR|39.84|33.51|263|187
Burlington|CA|43.33|-79.80|154|187
San Fernando del Valle de Catamarca|AR|-28.47|-65.78|55|187
Kielce|PL|50.87|20.63|300|187
Brownsville|US|25.93|-97.48|82|187
Itabuna|BR|-14.79|-39.28|69|187
Keruán|TN|35.68|10.10|48|187
Dixinn|GN|9.61|-13.63|14|187
Samundri|PK|31.06|72.96|188|186
Newport News|US|37.07|-76.48|128|186
Bahraich|IN|27.57|81.60|190|186
Sosnowiec|PL|50.27|19.19|300|186
Teresópolis|BR|-22.41|-42.97|144|186
Odivelas|PT|38.80|-9.18|268|186
Bragança Paulista|BR|-22.92|-46.54|144|186
Partido de Hurlingham|AR|-34.60|-58.63|54|186
Pskov|RU|57.82|28.33|265|185
Orsk|RU|51.23|58.47|284|185
Barra Mansa|BR|-22.54|-44.17|144|185
Cuidad de Roxas|PH|11.59|122.75|196|185
Potsdam|DE|52.40|13.06|250|185
Semnán|IR|35.58|53.38|217|185
Temirtau|KZ|50.05|72.96|206|185
Banja Luka|BA|44.77|17.19|286|185
Mahesana|IN|23.60|72.40|190|185
Ferraz de Vasconcelos|BR|-23.54|-46.37|144|185
Bolu|TR|40.73|31.60|263|185
Módena|IT|44.65|10.93|283|185
Msinga|ZA|-28.62|30.46|22|184
Tarento|IT|40.47|17.24|283|184
Izumi|JP|34.48|135.42|219|184
Abakán|RU|53.72|91.42|191|184
Qamishli|SY|37.05|41.22|175|184
Ibirité|BR|-20.02|-44.06|144|184
Toyokawa|JP|34.83|137.38|219|184
Seogwipo|KR|33.25|126.56|211|184
Cuango|AO|-9.14|18.05|31|184
Castellón de la Plana|ES|39.99|-0.04|272|184
Raiganj|IN|25.62|88.12|190|184
San Cristóbal de Las Casas|MX|16.74|-92.64|120|184
Aktau|KZ|43.65|51.16|161|183
Santa Bárbara d'Oeste|BR|-22.75|-47.41|144|183
Batala|IN|31.82|75.20|190|183
Saint Helens|GB|53.45|-2.75|270|183
Niš|RS|43.32|21.90|249|183
Oradea|RO|47.07|21.92|253|183
Sarrebruck|DE|49.23|7.00|255|183
Jaraguá do Sul|BR|-26.49|-49.07|144|183
Porto Seguro|BR|-16.45|-39.06|69|183
La Libertad Oeste|SV|13.70|-89.34|95|183
Mufulira|ZM|-12.55|28.26|33|182
Portmore|JM|17.97|-76.87|107|182
Guarapuava|BR|-25.39|-51.46|144|182
Yuzhno-Sajalinsk|RU|46.95|142.73|209|182
Matosinhos|PT|41.19|-8.68|268|182
Dessalines|HT|19.26|-72.52|134|182
Ditsobotla|ZA|-26.11|26.24|22|182
Serampore|IN|22.75|88.34|190|182
Yewa North|NG|7.15|2.92|28|182
El Mina|MR|18.06|-15.99|43|182
Akhisar|TR|38.92|27.84|263|181
Sherbrooke|CA|45.40|-71.90|123|181
Tachikawa|JP|35.71|139.41|219|181
Chattanooga|US|35.05|-85.27|128|181
Turbo|CO|8.09|-76.73|75|181
Ahuachapán Centro|SV|13.92|-89.85|95|181
Balakovo|RU|52.04|47.78|287|181
Cuauhtémoc|MX|28.41|-106.87|83|181
Tempe|US|33.43|-111.94|133|181
Uroševac|XK|42.37|21.16|249|181
Tunja|CO|5.54|-73.36|75|181
Aurora|US|41.76|-88.30|82|181
Ploiești|RO|44.94|26.02|253|181
Obuasi|GH|6.20|-1.67|1|180
Jaunpur|IN|25.75|82.69|190|180
Edirne|TR|41.67|26.57|263|180
Concordia|AR|-31.39|-58.02|54|180
Geelong|AU|-38.15|144.35|242|180
Partido de Ituzaingó|AR|-34.65|-58.67|54|180
Guri|KR|37.59|127.14|211|180
Hugli-Chuchura|IN|22.91|88.40|190|180
San Miguel|PH|15.15|120.98|196|180
Uji|JP|34.88|135.80|219|180
Tarija|BO|-21.53|-64.73|109|180
Yopal|CO|5.33|-72.39|75|179
Dosquebradas|CO|4.84|-75.68|75|179
Bisk|RU|52.52|85.17|169|179
Tolón|FR|43.12|5.93|279|179
Hamm|DE|51.68|7.82|250|179
Tiaret|DZ|35.37|1.32|3|179
Naogaon|BD|24.90|88.75|176|179
Playa|CU|23.09|-82.45|104|179
Concepción|PH|15.32|120.66|196|179
Santa Rosa|US|38.45|-122.70|111|178
Zemun|RS|44.85|20.40|249|178
Jima|ET|7.67|36.83|2|178
Sambizanga|AO|-8.81|13.26|31|178
Quevedo|EC|-1.03|-79.45|101|178
Reims|FR|49.27|4.03|279|178
Greater Taung|ZA|-27.50|24.44|22|178
Nablus|PS|32.22|35.26|181|178
Burgos|ES|42.34|-3.70|272|177
Gulu|UG|2.77|32.31|24|177
Livingstone|ZM|-17.85|25.87|33|177
Ludwigshafen|DE|49.48|8.44|255|177
La Pintana|CL|-33.58|-70.62|142|177
Surigao|PH|9.79|125.50|196|177
Ambato|EC|-1.24|-78.63|101|177
Riobamba|EC|-1.67|-78.65|101|177
Oldemburgo|DE|53.14|8.21|250|177
San Luis Río Colorado|MX|32.44|-114.77|153|177
Polomoloc|PH|6.22|125.06|196|177
Al Muharraq|BH|26.25|50.61|166|177
Breede Valley|ZA|-33.58|19.51|22|177
Attock|PK|33.77|72.37|188|177
Hamilton|NZ|-37.78|175.28|315|176
Bugía|DZ|36.75|5.06|3|176
Elk Grove|US|38.44|-121.38|111|176
Pabna|BD|24.02|89.30|176|176
Catumbela|AO|-12.42|13.53|31|176
Alcorcón|ES|40.35|-3.83|272|176
Šibarġan|AF|36.66|65.75|187|176
Santander|ES|43.47|-3.80|272|175
Oshawa|CA|43.90|-78.85|154|175
Ontario|US|34.05|-117.63|111|175
Albacete|ES|39.00|-1.86|272|175
Beşiktaş|TR|41.08|29.03|263|175
Departamento Luján de Cuyo|AR|-33.50|-62.97|56|175
Narashino|JP|35.68|140.03|219|175
Timon|BR|-5.09|-42.84|96|174
Rancho Cucamonga|US|34.12|-117.58|111|174
Baliwag|PH|14.95|120.90|196|174
Oceanside|US|33.21|-117.33|111|174
León|NI|12.43|-86.88|114|174
Gliwice|PL|50.29|18.67|300|174
Piedras Negras|MX|28.71|-100.53|124|174
Carúpano|VE|10.67|-63.24|79|174
Townsville|AU|-19.26|146.82|241|174
Cuddalore|IN|11.75|79.75|190|174
Patras|GR|38.25|21.73|248|174
Tremecén|DZ|34.88|-1.32|3|174
Nuadibú|MR|20.91|-17.05|43|174
Lancaster|US|34.69|-118.15|111|174
Habana del Este|CU|23.16|-82.27|104|173
Saint-Étienne|FR|45.43|4.39|279|173
Reggio Emilia|IT|44.70|10.63|283|173
Bertoua|CM|4.58|13.68|18|173
Kamakura|JP|35.32|139.55|219|173
Hitachi|JP|36.60|140.65|219|173
Jabaliya|PS|31.53|34.48|180|173
Blouberg|ZA|-23.14|29.00|22|173
Sacaba|BO|-17.40|-66.04|109|172
Kindu|CD|-2.95|25.92|32|172
Kaolack|SN|14.14|-16.08|15|172
Bidar|IN|17.90|77.55|190|172
Umhlabuyalingana|ZA|-27.02|32.73|22|172
Izumo|JP|35.40|132.69|219|172
Garden Grove|US|33.78|-117.96|111|172
Rafah|PS|31.29|34.25|180|172
Cazengo|AO|-9.30|14.91|31|172
Mülheim an der Ruhr|DE|51.43|6.88|255|172
Barreiras|BR|-12.15|-44.99|53|172
Partido de San Fernando|AR|-34.45|-58.57|54|172
Curicó|CL|-34.99|-71.24|142|172
Settat|MA|33.00|-7.62|13|172
Boma|CD|-5.85|13.05|27|172
Guiglo|CI|6.54|-7.49|0|171
Kufa|IQ|32.03|44.40|165|171
Araguaína|BR|-7.19|-48.21|53|171
Dangjin|KR|36.89|126.63|211|171
Tando Allahyar|PK|25.47|68.72|188|171
Pembroke Pines|US|26.01|-80.31|128|171
Chitagón|BD|22.34|91.83|176|171
Kohat|PK|33.59|71.44|188|171
Mwene-Ditu|CD|-7.00|23.45|32|171
Petite-Rivière-de-l'Artibonite|HT|19.13|-72.48|134|171
Gondomar|PT|41.15|-8.53|268|171
Escuintla|GT|14.30|-90.79|100|170
Fusagasugá|CO|4.34|-74.36|75|170
Olsztyn|PL|53.78|20.49|300|170
Tomakomai|JP|42.63|141.61|219|170
Baránavichi|BY|53.13|26.02|275|170
New Borg El Arab|EG|30.88|29.58|12|170
Machilipatnam|IN|16.17|81.13|190|170
Ipiales|CO|0.83|-77.64|75|170
Fort Collins|US|40.57|-105.08|91|170
Urayasu|JP|35.65|139.90|219|170
Puerto Montt|CL|-41.47|-72.94|142|170
Rýbinsk|RU|58.05|38.83|277|170
Palmdale|US|34.58|-118.12|111|169
Caluquembe|AO|-13.78|14.68|31|169
Lakota|CI|5.85|-5.68|0|169
Midnapore|IN|22.43|87.33|190|169
Seosan|KR|36.78|126.45|211|169
Jequié|BR|-13.86|-40.08|69|169
Chūō|JP|35.67|139.77|219|169
Springfield|US|37.20|-93.29|82|169
Santa Rita|VE|10.20|-67.55|79|169
Sakura|JP|35.72|140.22|219|169
San Juan|DO|18.81|-71.23|143|169
Chetumal|MX|18.49|-88.30|120|169
Nishio|JP|34.86|137.06|219|169
Ba-Phalaborwa|ZA|-23.92|30.83|22|169
Berrechid|MA|33.27|-7.59|13|169
Malanville|BJ|11.87|3.38|45|169
Bordj Bou Arréridj|DZ|36.07|4.77|3|168
Karaman|TR|37.18|33.22|263|168
Leverkusen|DE|51.03|6.98|255|168
Darmstadt|DE|49.87|8.65|255|168
Francisco Morato|BR|-23.28|-46.74|144|168
Hŭich'ŏn|KP|40.17|126.27|204|168
El Pireo|GR|37.94|23.65|248|168
Partido de San Nicolás|AR|-33.33|-60.23|54|168
ciudad de Almería|ES|36.84|-2.46|272|168
Oyama|JP|36.31|139.80|219|168
Caconda|AO|-13.74|15.06|31|168
Hirosaki|JP|40.60|140.46|219|168
Villa Canales|GT|14.48|-90.53|100|168
Regio de Calabria|IT|38.11|15.65|283|167
Tuguegarao|PH|17.61|121.73|196|167
Neukölln|DE|52.48|13.44|250|167
Itapecerica da Serra|BR|-23.72|-46.85|144|167
Atibaia|BR|-23.12|-46.55|144|167
Itu|BR|-23.26|-47.30|144|167
Arar|SA|30.98|41.02|208|167
Jutiapa|GT|14.29|-89.90|100|167
Mary|TM|37.60|61.83|163|167
Chandernagor|IN|22.87|88.37|190|167
Port St Johns|ZA|-31.54|29.42|22|167
Clarksville|US|36.53|-87.36|82|167
El Havre|FR|49.49|0.11|279|167
San Salvador Sur|SV|13.66|-89.18|95|167
Kismaayo|SO|-0.36|42.55|38|167
Offa|NG|8.15|4.68|28|167
Mahajanga|MG|-15.72|46.32|303|166
Siirt|TR|37.84|41.95|263|166
Osnabrück|DE|52.28|8.04|250|166
Caxias|BR|-4.86|-43.36|96|166
Sonsonate Este|SV|13.75|-89.68|95|166
Niiza|JP|35.79|139.57|219|166
Takaoka|JP|36.75|137.03|219|166
Kushiro|JP|42.98|144.38|219|166
Iwata|JP|34.72|137.85|219|166
Obihiro|JP|42.92|143.20|219|166
São Caetano do Sul|BR|-23.61|-46.57|144|166
Béchar|DZ|31.62|-2.22|3|166
Guimarães|PT|41.45|-8.29|268|166
Villa Cisneros|MA|23.72|-15.95|13|165
Warrington|GB|53.39|-2.60|270|165
Udupi|IN|13.33|74.75|190|165
Saqqez|IR|36.25|46.27|217|165
Abu Kabir|EG|30.72|31.67|12|165
Faizabad|IN|26.78|82.13|190|165
Bielsko-Biała|PL|49.82|19.04|300|165
Idlib|SY|35.93|36.63|175|165
Lages|BR|-27.82|-50.33|144|165
Cienfuegos|CU|22.15|-80.44|104|165
San Salvador Oeste|SV|13.80|-89.18|95|165
Bocoio|AO|-12.47|14.13|31|165
Solingen|DE|51.17|7.08|255|165
Abengourou|CI|6.73|-3.50|0|164
Kanchipuram|IN|12.83|79.71|190|164
Almétievsk|RU|54.90|52.30|284|164
Hadano|JP|35.37|139.22|219|164
Teixeira de Freitas|BR|-17.54|-39.74|69|164
Chillán|CL|-36.61|-72.10|142|164
Musoma|TZ|-1.51|33.80|16|164
Arnhem|NL|51.98|5.92|245|164
Quibala|AO|-10.73|14.98|31|164
Poços de Caldas|BR|-21.79|-46.56|144|164
Villeurbanne|FR|45.77|4.88|279|164
Metsimaholo|ZA|-26.93|28.04|22|164
Salinas|US|36.68|-121.66|111|164
Tokat|TR|40.31|36.55|263|163
Moga|IN|30.82|75.17|190|163
Pocheon|KR|37.89|127.20|211|163
Skikda|DZ|36.87|6.90|3|163
Muzaffargarh|PK|30.07|71.19|188|163
Kebili|TN|33.70|8.96|48|163
Yizaj|UZ|40.12|67.85|210|163
Hayward|US|37.67|-122.08|111|163
Huddersfield|GB|53.65|-1.78|270|163
Ube|JP|33.95|131.25|219|163
La Libertad Centro|SV|13.88|-89.36|95|163
Pandi|PH|14.87|120.95|196|163
Capas|PH|15.34|120.59|196|163
Anaco|VE|9.43|-64.47|79|163
Enschede|NL|52.22|6.89|245|163
Reading|GB|51.45|-0.97|270|163
Haarlem|NL|52.38|4.64|245|163
Perugia|IT|43.11|12.39|283|163
Sullana|PE|-4.90|-80.69|110|162
Taldykorgan|KZ|45.02|78.37|159|162
Kitale|KE|1.02|35.00|40|162
Parnaíba|BR|-2.90|-41.78|96|162
Nazilli|TR|37.91|28.32|263|162
Ouidah|BJ|6.37|2.08|45|162
Engcobo|ZA|-31.68|28.09|22|162
Västerås|SE|59.62|16.53|291|162
Godhra|IN|22.78|73.61|190|162
Dijon|FR|47.32|5.04|279|162
Tema|GH|5.67|-0.02|1|162
Cádiz|PH|10.95|123.30|196|162
Daule|EC|-1.87|-79.98|101|161
Inage-ku|JP|35.64|140.11|219|161
Dánao|PH|10.53|123.93|196|161
Alagoinhas|BR|-12.14|-38.42|69|161
San Cristóbal de La Laguna|ES|28.49|-16.32|229|161
San Miguel del Padrón|CU|23.10|-82.33|104|161
Umzumbe|ZA|-30.48|30.34|22|161
Kutaisi|GE|42.27|42.71|216|161
Kidapawan|PH|7.01|125.09|196|161
Chittoor|IN|13.20|79.12|190|161
Pindamonhangaba|BR|-22.92|-45.46|144|161
Split|HR|43.51|16.44|301|161
Moqhaka|ZA|-27.50|27.19|22|161
Novocherkask|RU|47.42|40.09|299|161
Miyakonojō|JP|31.72|131.06|219|160
Đồng Hới|VN|17.48|106.60|182|160
Mogi Guaçu|BR|-22.37|-46.94|144|160
Kámensk-Uralsky|RU|56.40|61.93|225|160
Ferkessédougou|CI|9.59|-5.19|0|160
Southend-on-Sea|GB|51.54|0.71|270|160
Ciudad Acuña|MX|29.32|-100.95|130|160
Ezeiza|AR|-34.83|-58.52|54|160
Jost|AF|33.33|69.92|187|160
Koudougou|BF|12.25|-2.37|44|160
Bingöl|TR|38.89|40.50|263|160
Dhamar|YE|14.55|44.40|158|160
Tiro|LB|33.27|35.20|170|160
Milagro|EC|-2.13|-79.59|101|160
Manzanillo|MX|19.05|-104.32|70|160
Marbella|ES|36.51|-4.88|272|160
Ekibastuz|KZ|51.73|75.33|206|160
Raymond Mhlaba|ZA|-32.77|26.63|22|160
Chirchiq|UZ|41.47|69.58|215|159
Patos de Minas|BR|-18.59|-46.51|144|159
Ramat Gan|IL|32.07|34.82|186|159
Uttarpara|IN|22.67|88.35|190|159
Hat Yai|TH|7.02|100.47|168|159
Praia|CV|14.92|-23.51|230|159
Angers|FR|47.47|-0.55|279|159
Quipungo|AO|-14.82|14.55|31|159
Jamalpur|BD|24.90|89.94|176|159
Benoni|ZA|-26.19|28.32|22|159
Bolduque|NL|51.70|5.32|245|159
Matsusaka|JP|34.58|136.53|219|158
Klaipėda|LT|55.71|21.14|298|158
Ōgaki|JP|35.36|136.60|219|158
Buenos Aires|PE|-9.12|-78.53|110|158
Bharuch|IN|21.69|72.98|190|158
Nador|MA|35.17|-2.93|13|158
Abaetetuba|BR|-1.72|-48.88|72|158
Kasama|ZM|-10.21|31.18|33|158
Bonao|DO|18.93|-70.40|143|158
Ibarra|EC|0.36|-78.13|101|158
Gorja|PK|31.15|72.68|188|158
Girga|EG|26.34|31.89|12|158
Banha|EG|30.46|31.18|12|158
Ramotshere Moiloa|ZA|-25.21|26.12|22|158
Szeged|HU|46.25|20.17|254|158
Calama|CL|-22.46|-68.93|142|158
Erzincan|TR|39.75|39.49|263|157
George|ZA|-33.97|22.45|22|157
Coptos|EG|26.00|32.82|12|157
Paranaguá|BR|-25.52|-48.51|144|157
Macon|US|32.84|-83.63|128|157
Baní|DO|18.29|-70.33|143|157
Chau Doc|VN|10.70|105.12|182|157
Zlatoúst|RU|55.17|59.67|225|157
Corona|US|33.87|-117.57|111|157
Erode|IN|11.34|77.72|190|157
Itapetininga|BR|-23.59|-48.05|144|157
Harrar Jugol|ET|9.31|42.13|2|157
Luau|AO|-10.70|22.23|31|157
Zabrze|PL|50.30|18.78|300|157
Tizi Ouzou|DZ|36.72|4.05|3|157
San José|PH|15.79|120.99|196|157
Ravena|IT|44.42|12.20|283|157
Saharsa|IN|25.88|86.60|190|157
Rio das Ostras|BR|-22.53|-41.95|144|156
Adzopé|CI|6.10|-3.86|0|156
Coímbra|PT|40.21|-8.43|268|156
Herne|DE|51.54|7.22|250|156
Lévis|CA|46.80|-71.18|123|156
Mariveles|PH|14.43|120.48|196|156
Grenoble|FR|45.19|5.73|279|156
Virrey del Pino|AR|-34.84|-58.65|54|156
Heidelberg|DE|49.41|8.69|255|156
Cẩm Phả|VN|21.01|107.27|182|156
Bajos de Haina|DO|18.42|-70.03|143|156
Lakewood|US|39.71|-105.10|91|156
Vidisha|IN|23.52|77.81|190|156
Jinotega|NI|13.09|-86.00|114|156
Minglanilla|PH|10.24|123.80|196|156
Springfield|US|42.11|-72.55|128|156
Pathankot|IN|32.27|75.65|190|156
Paderborn|DE|51.72|8.77|250|156
Sunnyvale|US|37.37|-122.04|111|156
Gros-Morne|HT|19.67|-72.68|134|156
Hitachinaka|JP|36.40|140.53|219|156
Senador Canedo|BR|-16.71|-49.09|77|156
Saint-Denis|RE|-20.88|55.45|313|156
Maxixe|MZ|-23.86|35.35|35|156
Esmeraldas|EC|0.95|-79.67|101|155
Souk Ahras|DZ|36.29|7.95|3|155
Jasaviurt|RU|43.25|46.58|247|155
Chlef|DZ|36.16|1.33|3|155
Camaragibe|BR|-8.02|-34.98|138|155
El Eulma|DZ|36.15|5.69|3|155
Salzburgo|AT|47.80|13.04|297|155
Uiwang|KR|37.34|126.97|211|155
Zango|NG|12.93|8.53|28|155
Brăila|RO|45.27|27.96|253|155
Port-Gentil|GA|-0.72|8.78|29|155
Edremit|TR|39.60|27.02|263|154
Rudrapur|IN|28.97|79.40|190|154
Cagliari|IT|39.21|9.11|283|154
Bandırma|TR|40.35|27.97|263|154
Lucapa|AO|-8.42|20.74|31|154
Tanout|NE|14.97|8.88|42|154
Santana de Parnaíba|BR|-23.44|-46.92|144|154
Dibrugarh|IN|27.48|94.90|190|154
Consolación|PH|10.40|123.95|196|154
Neuss|DE|51.20|6.69|255|154
Palo Negro|VE|10.16|-67.56|79|154
Jackson|US|32.30|-90.18|82|154
Veraval|IN|20.90|70.37|190|154
Hazaribagh|IN|23.98|85.35|190|154
Hoeryŏng|KP|42.43|129.75|204|154
Abbotsford|CA|49.05|-122.33|156|154
Tochigi|JP|36.38|139.73|219|154
Méagui|CI|5.40|-6.55|0|153
Ruhengeri|RW|-1.49|29.64|26|153
Andong|KR|36.57|128.72|211|153
Balurghat|IN|25.22|88.77|190|153
Bytom|PL|50.35|18.92|300|153
Kariya|JP|34.99|137.00|219|153
Nevşehir|TR|38.62|34.71|263|153
Killeen|US|31.11|-97.73|82|153
Hollywood|US|26.02|-80.17|128|153
Newcastle|AU|-32.92|151.75|244|153
Ueda|JP|36.40|138.25|219|153
Tete|MZ|-16.16|33.59|35|153
Nalkán|PH|7.07|124.02|196|153
Naguanagua|VE|10.25|-68.01|79|153
Aguié|NE|13.50|7.78|42|153
Murfreesboro|US|35.85|-86.39|82|153
Sinpo|KP|40.08|128.25|204|153
Wazirabad|PK|32.44|74.11|188|153
Pouso Alegre|BR|-22.23|-45.93|144|153
Sagay|PH|10.90|123.42|196|153
Kastamonu|TR|41.38|33.78|263|153
Choluteca|HN|13.31|-87.20|152|153
Amatitlán|GT|14.47|-90.62|100|152
Noda|JP|35.96|139.87|219|152
Livorno|IT|43.55|10.32|283|152
Gwangyang|KR|34.94|127.70|211|152
Intsika Yethu|ZA|-32.01|27.58|22|152
Logroño|ES|42.47|-2.45|272|152
Kawanishi|JP|34.83|135.42|219|152
Joló|PH|6.05|121.00|196|152
Vila Franca de Xira|PT|38.95|-8.98|268|152
Wadi as-Ser|JO|31.95|35.82|160|152
Pasadena|US|29.68|-95.17|82|152
Gonbad-e Kavus|IR|37.25|55.17|217|152
Bukit Merah|SG|1.28|103.82|213|152
Bellevue|US|47.61|-122.19|111|152
Nimes|FR|43.84|4.36|279|152
Pomona|US|34.06|-117.76|111|152
Los Cayos|HT|18.20|-73.75|134|152
Araucária|BR|-25.59|-49.41|144|152
Matanzas|CU|23.05|-81.57|104|152
Ratisbona|DE|49.02|12.08|255|152
Tauranga|NZ|-37.69|176.17|315|151
Isabela|PH|6.70|121.97|196|151
Kerch|RU|45.34|36.47|299|151
Escondido|US|33.12|-117.08|111|151
Rímini|IT|44.06|12.57|283|151
Manzanillo|CU|20.34|-77.11|104|151
Podgorica|ME|42.44|19.26|280|151
Arayat|PH|15.15|120.77|196|151
Chichicastenango|GT|14.94|-91.11|100|151
Copiapó|CL|-27.37|-70.33|142|151
Kırşehir|TR|39.15|34.16|263|151
Kragujevac|RS|44.01|20.92|249|151
San Miguel Petapa|GT|14.50|-90.55|100|151
San Miguel de la Atalaya|HT|19.37|-72.33|134|151
Higashimurayama|JP|35.75|139.47|219|150
Ipokia|NG|6.62|2.81|28|150
Jaranwala|PK|31.33|73.42|188|150
Joliet|US|41.53|-88.08|82|150
Santiago|PH|16.68|121.55|196|150
Sakaka|SA|29.97|40.20|208|150
Charleston|US|32.78|-79.93|128|150
Badajoz|ES|38.88|-6.97|272|150
Kuki|JP|36.06|139.67|219|150
Tandil|AR|-37.32|-59.13|54|150
Mesquite|US|32.78|-96.61|82|150
Mzuzu|MW|-11.45|34.03|9|150
Valdivia|CL|-39.81|-73.25|142|150
Ani|TR|40.51|43.57|263|150
Kulim|MY|5.37|100.56|192|150
Babilonia|IQ|32.52|44.42|165|150
Urgench|UZ|41.53|60.62|210|150
Ocumare del Tuy|VE|10.11|-66.78|79|150
Derna|LY|32.76|22.64|47|150
Villanueva|HN|15.32|-87.99|152|150
Muzaffarabad|PK|34.37|73.47|188|150
Ilida|GR|37.89|21.37|248|150
Jyväskylä|FI|62.24|25.74|261|150
Aix-en-Provence|FR|43.53|5.45|279|150
Zacatecas|MX|22.77|-102.58|70|150
Asaba|NG|6.18|6.73|28|150
Mihama-ku|JP|35.64|140.06|219|150
Sonsonate Centro|SV|13.72|-89.73|95|149
Lashio|MM|22.94|97.75|224|149
Usulután Este|SV|13.34|-88.44|95|149
Imabari|JP|34.07|133.00|219|149
Port Louis|MU|-20.16|57.50|311|149
Ağrı|TR|39.72|43.05|263|149
Saint-Denis|FR|48.94|2.35|279|149
Mongu|ZM|-15.42|23.28|33|149
Musashino|JP|35.72|139.57|219|149
Melipilla|CL|-33.69|-71.21|142|149
Saguenay|CA|48.42|-71.07|123|149
Melitópol|UA|46.85|35.37|288|149
Potchefstroom|ZA|-26.71|27.10|22|149
Mati|PH|6.95|126.22|196|149
Bridgeport|US|41.18|-73.20|128|149
Coquitlam|CA|49.27|-122.78|156|149
Abbottabad|PK|34.15|73.22|188|149
Ikere|NG|7.50|5.23|28|149
Calapán|PH|13.41|121.18|196|149
Sayama|JP|35.85|139.41|219|148
Taza|MA|34.21|-4.01|13|148
Dundee|GB|56.46|-2.97|270|148
Santa Ana Oeste|SV|13.99|-89.68|95|148
Lüleburgaz|TR|41.41|27.36|263|148
M'Banza Kongo|AO|-6.27|14.25|31|148
Rize|TR|41.02|40.52|263|148
Quilpué|CL|-33.05|-71.44|142|148
Rafael Castillo|AR|-34.72|-58.62|54|148
Komaki|JP|35.29|136.91|219|148
Siem Riep|KH|13.36|103.86|202|148
Barrie|CA|44.39|-79.69|154|148
Mandeni|ZA|-29.12|31.47|22|148
Savannah|US|32.05|-81.10|128|148
Dargol|NE|13.92|1.24|42|148
Roseville|US|38.75|-121.29|111|148
Bocaue|PH|14.80|120.93|196|148
La Guardia|BO|-18.00|-63.18|109|148
Pórac|PH|15.07|120.54|196|148
Isiro|CD|2.78|27.62|27|148
Oxford|GB|51.75|-1.26|270|148
Villa de Álvarez|MX|19.26|-103.74|70|147
Sumbawanga|TZ|-7.97|31.62|16|147
Osorno|CL|-40.57|-73.15|142|147
Malakal|SS|9.53|31.65|23|147
La Lisa|CU|23.02|-82.46|104|147
Luanshya|ZM|-13.13|28.40|33|147
Kafr el Sheij|EG|31.10|30.95|12|147
Tama|JP|35.64|139.45|219|147
Yonago|JP|35.43|133.33|219|147
Kramatórsk|UA|48.74|37.58|288|147
Torrance|US|33.84|-118.34|111|147
Estación Central|CL|-33.45|-70.68|142|147
Kalemie|CD|-5.91|29.19|32|147
Colima|MX|19.24|-103.73|70|147
Dawei|MM|14.04|98.19|224|147
Hadejia|NG|12.43|10.05|28|147
Cairns|AU|-16.93|145.78|241|147
Daska|PK|32.32|74.35|188|147
Keren|ER|15.78|38.45|4|146
West Bromwich|GB|52.52|-1.98|270|146
Lárisa|GR|39.64|22.41|248|146
Torrejón de Ardoz|ES|40.45|-3.48|272|146
Zipaquirá|CO|5.02|-74.00|75|146
Clermont-Ferrand|FR|45.78|3.09|279|146
Lérida|ES|41.62|0.63|272|146
Le Mans|FR|48.00|0.20|279|146
Colina|CL|-33.20|-70.67|142|146
Dadu|PK|26.73|67.78|188|146
Salamanca|ES|40.97|-5.66|272|146
Floridablanca|PH|14.97|120.53|196|146
Urdaneta|PH|15.98|120.57|196|146
Leiría|PT|39.74|-8.81|268|146
Dande|AO|-8.58|13.66|31|146
Mostaganem|DZ|35.93|0.09|3|146
Partido de Tandil|AR|-37.07|-59.13|54|146
Gloucester|GB|51.87|-2.25|270|146
Heraclión|GR|35.34|25.13|248|145
Ereğli|TR|37.51|34.05|263|145
Cuscatlán Sur|SV|13.72|-88.93|95|145
Iruma|JP|35.84|139.39|219|145
Arad|RO|46.17|21.32|253|145
Salavat|RU|53.37|55.93|284|145
Khairpur|PK|27.53|68.77|188|145
Bukoba|TZ|-1.33|31.82|16|145
Elundini|ZA|-30.92|28.34|22|145
Lausana|CH|46.53|6.63|302|145
Foggia|IT|41.46|15.55|283|145
Verrettes|HT|19.05|-72.47|134|145
Comayagua|HN|14.45|-87.64|152|145
Moshi|TZ|-3.33|37.34|16|145
Al-Bab|SY|36.37|37.52|175|145
Kelowna|CA|49.88|-119.44|87|145
Umdoni|ZA|-30.28|30.75|22|145
Trois-Rivières|CA|46.35|-72.55|123|144
Malasiqui|PH|15.92|120.42|196|144
Kumba|CM|4.63|9.45|18|144
Al Mukalla|YE|14.53|49.13|158|144
Asaka|JP|35.80|139.59|219|144
Rhamu|KE|3.94|41.22|40|144
Vila Nova de Famalicão|PT|41.42|-8.52|268|144
Kopeysk|RU|55.10|61.62|225|144
Guelph|CA|43.55|-80.25|154|144
Tarragona|ES|41.12|1.25|272|144
Kakamigahara|JP|35.40|136.88|219|144
Ozámiz|PH|8.15|123.85|196|144
Fullerton|US|33.88|-117.93|111|144
Cauayan|PH|16.77|121.78|196|144
San José|PH|12.35|121.07|196|143
Desouk|EG|31.13|30.65|12|143
Gazni|AF|33.55|68.42|187|143
Hoima|UG|1.43|31.35|24|143
Tuggurt|DZ|33.10|6.07|3|143
Kusatsu|JP|35.01|135.96|219|143
Huelva|ES|37.25|-6.95|272|143
Surprise|US|33.63|-112.37|133|143
Cizre|TR|37.33|42.18|263|143
Ndwedwe|ZA|-29.42|30.97|22|143
Toba Tek Singh|PK|30.97|72.48|188|143
Los Ángeles|CL|-37.47|-72.35|142|143
La Trinidad|PH|16.46|120.59|196|143
Ashikaga|JP|36.34|139.45|219|143
Telford|GB|52.68|-2.45|270|143
General Rodríguez|AR|-34.62|-58.95|54|143
Shahrisabz|UZ|39.05|66.83|210|143
Santa Maria da Feira|PT|40.93|-8.53|268|143
Dos Hermanas|ES|37.28|-5.92|272|143
Udu|NG|5.47|5.82|28|142
Moundou|TD|8.57|16.08|41|142
Nizip|TR|37.01|37.80|263|142
Toda|JP|35.82|139.68|219|142
Brest|FR|48.39|-4.49|279|142
Puerto Cabezas|NI|14.03|-83.38|114|142
Lichinga|MZ|-13.30|35.25|35|142
Illéla|NE|14.46|5.24|42|142
McAllen|US|26.22|-98.24|82|142
Negombo|LK|7.21|79.84|174|142
Maia|PT|41.23|-8.62|268|142
Yalta|UA|44.50|34.17|288|142
Okinawa|JP|26.33|127.81|219|142
Namacunde|AO|-17.30|15.85|31|142
Boca Chica|DO|18.45|-69.61|143|142
Bahawalnagar|PK|29.99|73.25|188|142
Misato|JP|35.83|139.87|219|142
Chililabombwe|ZM|-12.37|27.83|33|142
Damaturu|NG|11.75|11.97|28|142
Olmaliq|UZ|40.85|69.60|215|142
Thornton|US|39.90|-104.95|91|142
Moriguchi|JP|34.74|135.56|219|142
Preston|GB|53.76|-2.70|270|142
Chipata|ZM|-13.64|32.65|33|142
Yahrom|IR|28.50|53.57|217|142
Bondoukou|CI|8.04|-2.80|0|142
Khuzdar|PK|27.80|66.62|188|141
Visalia|US|36.33|-119.29|111|141
Pemba|MZ|-12.97|40.52|35|141
Olathe|US|38.88|-94.80|82|141
Pitești|RO|44.87|24.88|253|141
Setúbal|PT|38.52|-8.89|268|141
Gweru|ZW|-19.45|29.82|21|141
uPhongolo|ZA|-27.38|31.62|22|141
Gainesville|US|29.67|-82.34|128|141
Nasugbú|PH|14.07|120.63|196|141
Fujieda|JP|34.87|138.26|219|141
Fukaya|JP|36.20|139.28|219|141
Ingolstadt|DE|48.76|11.43|255|141
Mtwara|TZ|-10.27|40.18|16|141
Tabaco|PH|13.35|123.73|196|141
Senqu|ZA|-30.87|27.56|22|141
Norzagaray|PH|14.92|121.05|196|141
Middlesbrough|GB|54.57|-1.23|270|141
Bangui|NE|13.67|6.18|42|140
Samarra|IQ|34.20|43.89|165|140
Cárcar|PH|10.12|123.63|196|140
Yaritagua|VE|10.08|-69.13|79|140
Lephalale|ZA|-23.68|27.80|22|140
Dihlabeng|ZA|-28.36|28.30|22|140
Torbat-e Heidarije|IR|35.27|59.22|217|140
Kornaka|NE|14.10|6.90|42|140
Zielona Góra|PL|51.94|15.51|300|140
Áqaba|JO|29.53|35.01|160|140
Orange|US|33.80|-117.83|111|140
Darwin|AU|-12.44|130.84|239|140
Denton|US|33.22|-97.13|82|140
Departamento San Martín|AR|-33.07|-68.32|59|140
Atbara|SD|17.72|33.98|25|140
Shinyanga|TZ|-3.67|33.43|16|140
Serdivan|TR|40.77|30.36|263|140
Villa Alemana|CL|-33.04|-71.37|142|140
Momostenango|GT|15.04|-91.41|100|140
Warren|US|42.51|-83.03|92|139
Tours|FR|47.39|0.69|279|139
Miskolc|HU|48.10|20.78|254|139
La Romana|DO|18.43|-68.97|143|139
Plaza de la Revolución|CU|23.12|-82.39|104|139
Kokshetau|KZ|53.28|69.40|206|139
Sogamoso|CO|5.71|-72.93|75|139
Apeldoorn|NL|52.21|5.97|245|139
Gingóog|PH|8.82|125.10|196|139
Ishinomaki|JP|38.43|141.30|219|139
Reikiavik|IS|64.15|-21.93|233|139
Pasadena|US|34.15|-118.14|111|139
Sancti Spíritus|CU|21.93|-79.44|104|139
Whitby|CA|43.88|-78.94|154|139
Waco|US|31.55|-97.15|82|138
Cambridge|CA|43.36|-80.31|154|138
Médéa|DZ|36.27|2.75|3|138
La Libertad Sur|SV|13.67|-89.29|95|138
Dhahran|SA|26.27|50.15|208|138
Dabou|CI|5.33|-4.38|0|138
Daraga|PH|13.15|123.71|196|138
Pécs|HU|46.07|18.23|254|138
Guagua|PH|14.97|120.63|196|138
Candelaria|PH|13.93|121.42|196|138
Maikop|RU|44.60|40.08|299|138
Ourafane|NE|14.07|8.13|42|138
Cedar Rapids|US|41.98|-91.67|82|138
Luxemburgo|LU|49.61|6.13|271|138
Dayton|US|39.77|-84.20|128|138
Iğdır|TR|39.92|44.05|263|138
Negage|AO|-7.77|15.27|31|138
Fort Portal|UG|0.66|30.28|24|138
West Valley City|US|40.69|-111.99|91|137
Parla|ES|40.24|-3.77|272|137
Talavera|PH|15.58|120.92|196|137
Sinfra|CI|6.62|-5.91|0|137
Quillacollo|BO|-17.40|-66.28|109|137
Hampton|US|37.03|-76.34|128|137
Porto Amboim|AO|-10.73|13.76|31|137
Berna|CH|46.95|7.45|302|137
Bizerta|TN|37.28|9.87|48|137
St. Catharines|CA|43.18|-79.23|154|137
Silay|PH|10.80|122.97|196|137
Hagónoy|PH|14.83|120.73|196|137
Willemstad|CW|12.11|-68.94|89|137
Huehuetenango|GT|15.31|-91.48|100|137
Departamento Rawson|AR|-31.57|-68.52|62|137
San Justo|AR|-34.68|-58.55|54|137
Dipólog|PH|8.59|123.34|196|137
Amiens|FR|49.89|2.30|279|136
San Carlos de Bariloche|AR|-41.15|-71.30|59|136
San José del Cabo|MX|23.06|-109.71|119|136
Termez|UZ|37.22|67.28|210|136
Granada|NI|11.93|-85.95|114|136
Bacău|RO|46.58|26.92|253|136
General Roca|AR|-39.03|-67.58|63|136
Birgunj|NP|27.00|84.87|189|136
Ciudad Sandino|NI|12.17|-86.35|114|136
Tobruk|LY|32.08|23.95|47|136
Umeå|SE|63.83|20.25|291|136
Stamford|US|41.10|-73.55|128|135
Guitega|BI|-3.43|29.93|11|135
Rionegro|CO|6.15|-75.37|75|135
Nkongsamba|CM|4.95|9.92|18|135
Okhahlamba|ZA|-28.73|29.37|22|135
Agboville|CI|5.92|-4.21|0|135
Gimcheon|KR|36.12|128.12|211|135
Victorville|US|34.54|-117.29|111|135
Miramar|US|25.98|-80.28|128|135
El Oued|DZ|33.37|6.87|3|135
Yasuj|IR|30.67|51.58|217|135
Mörön|MN|49.64|100.16|221|135
Çanakkale|TR|40.15|26.40|263|134
Ascalón|IL|31.67|34.57|186|134
Nakhon Ratchasima|TH|14.97|102.08|168|134
Pforzheim|DE|48.89|8.70|255|134
Coral Springs|US|26.27|-80.26|128|134
Laghouat|DZ|33.80|2.87|3|134
Sterling Heights|US|42.58|-83.03|92|134
Jérémie|HT|18.65|-74.11|134|134
San Juan|PH|14.60|121.03|196|134
Sibiu|RO|45.80|24.15|253|134
Londuimbale|AO|-12.24|15.31|31|134
unidad municipal de Heraclión|GR|35.32|25.12|248|134
Navoi|UZ|40.08|65.38|210|134
Marianao|CU|23.08|-82.43|104|134
Magalang|PH|15.21|120.66|196|134
Neftekamsk|RU|56.08|54.25|266|134
Tiráspol|MD|46.85|29.63|256|134
Ruda Śląska|PL|50.27|18.87|300|134
Edfu|EG|24.98|32.88|12|134
Rybnik|PL|50.08|18.50|300|134
Swartland|ZA|-33.33|18.67|22|134
Wurzburgo|DE|49.79|9.93|255|134
Larache|MA|35.20|-6.15|13|134
Borisov|BY|54.22|28.51|275|134
Peristeri|GR|38.02|23.68|248|134
Madinat Hamad|BH|26.11|50.51|166|134
Segú|ML|13.43|-6.22|5|134
Matagalpa|NI|12.93|-85.92|114|133
Pitalito|CO|1.85|-76.05|75|133
Offenbach del Meno|DE|50.10|8.77|255|133
Bibemi|CM|9.32|13.88|18|133
San Carlos|PH|10.49|123.41|196|133
Yalova|TR|40.66|29.27|263|133
Uargla|DZ|31.95|5.32|3|133
Malé|MV|4.17|73.51|310|133
Milton|CA|43.51|-79.88|154|133
M'Sila|DZ|35.71|4.54|3|133
Óbninsk|RU|55.10|36.62|277|133
Villa Madero|AR|-34.68|-58.50|54|133
Duitama|CO|5.82|-73.03|75|133
Bereznikí|RU|59.42|56.78|225|133
Schaerbeek|BE|50.87|4.37|252|133
Rejovot|IL|31.89|34.81|186|133
Ödemiş|TR|38.23|27.97|263|133
Vavoua|CI|7.38|-6.48|0|133
Heilbronn|DE|49.14|9.22|255|133
Innsbruck|AT|47.27|11.39|297|132
Kingston|CA|44.23|-76.48|154|132
Rustavi|GE|41.54|45.01|216|132
Villa Mercedes|AR|-33.67|-65.47|63|132
Zárate|AR|-34.10|-59.01|54|132
Annecy|FR|45.90|6.13|279|132
Musina|ZA|-22.42|29.75|22|132
Karabük|TR|41.20|32.63|263|132
Bongao|PH|5.03|119.77|196|132
San Pedro de la Paz|CL|-36.84|-73.10|142|132
Chicomba|AO|-14.13|14.92|31|132
Mataró|ES|41.53|2.45|272|132
Punta Arenas|CL|-53.16|-70.91|137|132
Danané|CI|7.27|-8.17|0|132
Jijel|DZ|36.82|5.77|3|132
Guimba|PH|15.66|120.77|196|131
Rosario|PH|13.85|121.21|196|131
Fürth|DE|49.48|10.99|255|131
Buea|CM|4.17|9.23|18|131
Santo Tomás|PH|7.53|125.62|196|131
Spanish Town|JM|18.00|-76.95|107|131
Kuşadası|TR|37.86|27.27|263|131
Quibdó|CO|5.69|-76.66|75|131
Magaria|NE|13.00|8.91|42|131
Surat Thani|TH|9.14|99.33|168|131
Lao Cai|VN|22.42|104.00|182|131
Witzenberg|ZA|-33.00|19.67|22|131
Gotinga|DE|51.53|9.94|250|131
Kozan|TR|37.45|35.81|263|130
Los Guayos|VE|10.18|-67.93|79|130
Ulm|DE|48.40|9.99|255|130
Udǭn Thānī|TH|17.43|102.79|168|130
Relizane|DZ|35.74|0.56|3|130
Ciudad de Battambang|KH|13.10|103.20|202|130
Limoges|FR|45.83|1.26|279|130
Mardin|TR|37.31|40.73|263|130
Zwolle|NL|52.52|6.10|245|130
Girardot|CO|4.30|-74.80|75|130
Kaspisk|RU|42.88|47.63|247|130
Wolfsburgo|DE|52.42|10.79|250|130
Idanre|NG|7.10|5.13|28|130
Gapán|PH|15.31|120.95|196|130
Mianwali|PK|32.59|71.54|188|130
Chinguar|AO|-12.55|16.33|31|129
Stavanger|NO|58.97|5.73|278|129
Jecheon|KR|37.14|128.21|211|129
Buga|CO|3.90|-76.30|75|129
Ntabankulu|ZA|-30.98|29.30|22|129
La Banda|AR|-27.73|-64.25|64|129
Bat Yam|IL|32.02|34.75|186|129
Ferrara|IT|44.84|11.62|283|129
Guanabacoa|CU|23.13|-82.30|104|129
Örebro|SE|59.27|15.20|291|129
Puno|PE|-15.84|-70.02|110|129
Táriba|VE|7.82|-72.22|79|129
Saïda|DZ|34.83|0.15|3|128
Roudny|KZ|52.97|63.12|206|128
Győr|HU|47.68|17.63|254|128
Vehari|PK|30.04|72.35|188|128
Guasdualito|VE|7.25|-70.73|79|128
Santa Cruz Barillas|GT|15.80|-91.32|100|128
Jizan|SA|16.89|42.56|208|128
Santa Lucía Cotzumalguapa|GT|14.33|-91.02|100|128
Rodas|GR|36.17|27.92|248|128
Las Cumbres|PA|9.08|-79.53|131|127
Pedro Juan Caballero|PY|-22.57|-55.72|67|127
Bam|IR|29.11|58.36|217|127
Opole|PL|50.67|17.92|300|127
Koforidua|GH|6.08|-0.25|1|127
Madaoua|NE|14.07|5.96|42|127
Cerro Navia|CL|-33.42|-70.72|142|127
Latina|IT|41.47|12.90|283|127
Ephraim Mogale|ZA|-24.92|29.33|22|127
Mendoza|AR|-32.89|-68.84|59|127
Oumé|CI|6.38|-5.42|0|127
Nkonkobe|ZA|-32.77|26.78|22|127
Derbent|RU|42.06|48.29|247|127
Angren|UZ|41.01|70.07|215|127
Montero|BO|-17.34|-63.26|109|127
Santa Cruz|PH|14.28|121.42|196|127
Bayawan|PH|9.37|122.80|196|127
Guelmim|MA|28.98|-10.07|13|127
Ünye|TR|41.13|37.29|263|127
Bokhtar|TJ|37.84|68.78|179|127
Nefteyugansk|RU|61.10|72.60|200|127
Ajax|CA|43.86|-79.04|154|127
Catabola|AO|-12.14|17.24|31|127
Stari Grad|BA|43.87|18.43|286|127
Algeciras|ES|36.13|-5.45|272|127
Kuopio|FI|62.89|27.68|261|127
Nharea|AO|-11.17|17.25|31|126
Issia|CI|6.49|-6.59|0|126
Makeni|SL|8.88|-12.04|19|126
Ho|GH|6.61|0.47|1|126
Jijiga|ET|9.35|42.80|2|126
Jemisset|MA|33.81|-6.06|13|126
Tibiri|NE|13.57|7.05|42|126
Rosetta|EG|31.40|30.42|12|126
Partido de Olavarría|AR|-35.70|-63.00|63|126
Giresun|TR|40.90|38.42|263|126
Birnin Kebbi|NG|12.43|4.20|28|126
Molemole|ZA|-23.50|29.58|22|125
Giugliano de Campania|IT|40.93|14.20|283|125
Zoetermeer|NL|52.06|4.49|245|125
Polatlı|TR|39.58|32.15|263|125
El Cerro|CU|23.09|-82.39|104|125
Batáisk|RU|47.13|39.75|299|125
Salerno|IT|40.68|14.76|283|125
Sultán Kudarat|PH|7.23|124.25|196|125
Tychy|PL|50.12|18.99|300|125
Juticalpa|HN|14.67|-86.22|152|125
San Fernando|PH|16.62|120.32|196|125
Alcazarquivir|MA|35.00|-5.90|13|125
Ouahigouya|BF|13.58|-2.42|44|125
Grand-Bassam|CI|5.20|-3.73|0|125
Emalahleni|ZA|-31.60|27.19|22|125
Ovalle|CL|-30.60|-71.20|142|124
Chinautla|GT|14.70|-90.50|100|124
Trinidad|BO|-14.83|-64.90|109|124
Serik|TR|36.92|31.10|263|124
Dinalupihan|PH|14.88|120.47|196|124
Exeter|GB|50.73|-3.53|270|124
Bimbo|CF|4.33|18.52|6|124
Monza|IT|45.58|9.27|283|124
Leiden|NL|52.16|4.49|245|124
Ciudad Kaisǭn Phomvihān|LA|16.55|104.75|222|124
Bahía Montego|JM|18.47|-77.92|107|124
Santa Coloma de Gramanet|ES|41.45|2.21|272|124
Magangué|CO|9.25|-74.76|75|124
Cambridge|GB|52.21|0.12|270|124
Maicao|CO|11.38|-72.24|75|124
Jenifra|MA|32.93|-5.66|13|124
Kawit|PH|14.43|120.90|196|124
Garian|LY|32.17|13.02|47|123
León|ES|42.60|-5.57|272|123
Lekwa|ZA|-26.88|29.35|22|123
Alcobendas|ES|40.53|-3.63|272|123
Pinsk|BY|52.12|26.10|275|123
Parang|PH|7.37|124.27|196|123
Balkanabat|TM|39.51|54.37|163|123
Terrebonne|CA|45.70|-73.63|154|123
San Ildefonso|PH|15.08|120.94|196|123
Bloléquin|CI|6.57|-8.00|0|123
Cherkesk|RU|44.22|42.06|247|123
Kaya|BF|13.08|-1.08|44|123
Munchŏn|KP|39.26|127.36|204|123
Kilifi|KE|-3.63|39.85|40|123
Amahlathi|ZA|-32.57|27.43|22|123
Tabuk|PH|17.41|121.44|196|123
Machiques|VE|10.06|-72.55|79|123
Sjirat|MA|33.85|-7.03|13|123
Behbahan|IR|30.60|50.24|217|123
Metz|FR|49.12|6.18|279|123
Cagua|VE|10.19|-67.46|79|123
Barcelos|PT|41.53|-8.62|268|122
Puerto Cortés|HN|15.85|-87.94|152|122
Umvoti|ZA|-29.06|30.59|22|122
Calumpit|PH|14.92|120.77|196|122
Ciudad Ojeda|VE|10.20|-71.30|79|122
Dordrecht|NL|51.80|4.68|245|122
Gyumri|AM|40.78|43.83|226|122
Colchester|GB|51.89|0.90|270|122
Lahti|FI|60.98|25.65|261|122
Chinandega|NI|12.63|-87.13|114|122
Hội An|VN|15.88|108.33|182|122
Rubtsovsk|RU|51.52|81.20|169|122
Perpiñán|FR|42.70|2.89|279|122
Ondjiva|AO|-17.07|15.73|31|122
Temperley|AR|-34.77|-58.38|54|121
Waterloo|CA|43.47|-80.52|154|121
Kamalia|PK|30.73|72.64|188|121
Doğubayazıt|TR|39.55|44.08|263|121
Puerto Paz|HT|19.95|-72.83|134|121
Upington|ZA|-28.46|21.24|22|121
Samandağ|TR|36.09|35.98|263|121
Bérgamo|IT|45.70|9.67|283|121
Apalit|PH|14.95|120.76|196|121
Sassari|IT|40.73|8.56|283|121
Apartadó|CO|7.88|-76.64|75|121
Stara Zagora|BG|42.43|25.63|290|121
Plaridel|PH|14.89|120.86|196|121
Navojoa|MX|27.08|-109.45|105|121
Porlamar|VE|10.96|-63.85|79|121
Anderlecht|BE|50.84|4.33|252|121
Providencia|CL|-33.43|-70.62|142|121
Hincha|HT|19.15|-72.02|134|121
Tepexpan|MX|19.61|-98.94|121|121
Coatepeque|GT|14.70|-91.87|100|121
Muş|TR|38.73|41.49|263|121
Catchiungo|AO|-12.57|16.23|31|121
Ngwathe|ZA|-26.90|27.46|22|121
Kot Adu|PK|30.47|70.96|188|120
Winterthur|CH|47.50|8.73|302|120
Novocheboksarsk|RU|56.12|47.50|294|120
Ramos Mejía|AR|-34.65|-58.57|54|120
Ruse|BG|43.84|25.95|290|120
Maastricht|NL|50.87|5.68|245|120
Seiyun|YE|15.97|48.78|158|120
Kandy|LK|7.29|80.64|174|120
Guelma|DZ|36.46|7.43|3|120
Nabatiye|LB|33.38|35.48|170|120
Gardaya|DZ|32.48|3.67|3|120
Sur|OM|22.57|59.53|197|120
Gorzów Wielkopolski|PL|52.73|15.25|300|120
Ghotki|PK|28.01|69.31|188|120
Pāksē|LA|15.12|105.78|222|120
Trento|IT|46.07|11.12|283|120
Ligao|PH|13.22|123.52|196|120
Palma Soriano|CU|20.21|-75.99|104|120
Sámal|PH|7.08|125.71|196|120
Suceava|RO|47.65|26.26|253|120
Pattaya|TH|12.95|100.89|168|120
Izeh|IR|31.83|49.87|217|119
Silifke|TR|36.38|33.93|263|119
Slough|GB|51.51|-0.59|270|119
Reutlingen|DE|48.48|9.22|255|119
Boulogne-Billancourt|FR|48.84|2.24|279|119
Totonicapán|GT|14.91|-91.36|100|119
Abnub|EG|27.27|31.15|12|119
Huaraz|PE|-9.53|-77.53|110|119
Beit Shemesh|IL|31.75|34.99|186|119
Berrouaghia|DZ|36.13|2.92|3|119
Rundu|NA|-17.92|19.77|49|119
Nowshera|PK|34.02|71.97|188|119
Pescara|IT|42.46|14.21|283|119
Brujas|BE|51.21|3.22|252|119
Bremerhaven|DE|53.55|8.58|250|119
Besanzón|FR|47.24|6.02|279|118
Bottrop|DE|51.52|6.93|255|118
Dr Nkosazana Dlamini Zuma|ZA|-29.79|29.50|22|118
Butwal|NP|27.70|83.45|189|118
Malita|PH|6.41|125.61|196|118
Ciénaga|CO|11.01|-74.25|75|118
Forlì|IT|44.22|12.04|283|118
Ubuhlebezwe|ZA|-30.19|30.17|22|118
Kompung Cham|KH|11.99|105.46|202|118
Guinguinto|PH|14.83|120.88|196|118
Manolo Fortich|PH|8.37|124.87|196|118
Kartepe|TR|40.75|30.01|263|118
Blackburn|GB|53.74|-2.48|270|118
Dolisie|CG|-4.20|12.68|10|118
Tahoua|NE|14.89|5.26|42|118
Saanich|CA|48.48|-123.38|156|118
Charallave|VE|10.24|-66.86|79|118
Uribia|CO|11.71|-72.27|75|118
Ruan|FR|49.44|1.10|279|118
La Paz Centro|SV|13.35|-88.95|95|118
La Asunción|VE|11.03|-63.86|79|118
Catacamas|HN|14.85|-85.89|152|117
Badin|PK|24.66|68.84|188|117
Piedecuesta|CO|6.99|-73.05|75|117
Setsoto|ZA|-28.58|27.57|22|117
Santa Rosa|AR|-36.62|-64.29|63|117
Banfora|BF|10.63|-4.76|44|117
Bandundu|CD|-3.32|17.38|27|117
Theewaterskloof|ZA|-34.17|19.50|22|117
Facatativá|CO|4.81|-74.36|75|117
Ciudad-balneario de Gelendzhik|RU|44.58|38.07|299|117
Los Baños|PH|14.17|121.22|196|117
Glan|PH|5.82|125.20|196|117
Cassongue|AO|-11.85|15.05|31|117
Tacurong|PH|6.69|124.68|196|117
Tongyeong|KR|34.85|128.42|211|117
Linköping|SE|58.41|15.63|291|117
La Unión Sur|SV|13.34|-87.84|95|117
Súbic|PH|14.88|120.23|196|117
Lamitan|PH|6.66|122.15|196|117
Chimaltenango|GT|14.66|-90.82|100|117
La Granja|CL|-33.54|-70.63|142|117
Santander de Quilichao|CO|3.01|-76.48|75|117
Oktiabrski|RU|54.48|53.48|284|117
Lira|UG|2.25|32.90|24|116
Erlangen|DE|49.59|11.01|255|116
Cheltenham|GB|51.90|-2.08|270|116
Orleans|FR|47.90|1.90|279|116
Xai-Xai|MZ|-25.05|33.65|35|116
Gabès|TN|33.88|10.10|48|116
Kadoma|ZW|-18.35|29.92|21|116
Coronel|CL|-37.02|-73.13|142|116
Ballarat|AU|-37.56|143.85|242|116
Dharan|NP|26.82|87.27|189|116
Qurayyat|SA|31.33|37.34|208|116
Ain Beida|DZ|35.80|7.39|3|116
Târgu Mureș|RO|46.55|24.56|253|116
Helsingborg|SE|56.04|12.72|291|116
Ras al-Khaimah|AE|25.79|55.95|178|116
Novomoskovsk|RU|54.03|38.27|277|116
Khǭnkǣn|TH|16.43|102.83|168|116
Nonsan|KR|36.20|127.08|211|116
Valle de La Pascua|VE|9.20|-66.01|79|116
Sri Jayawardenapura Kotte|LK|6.90|79.92|174|116
Esbjerg|DK|55.47|8.45|257|116
Midsáyap|PH|7.19|124.53|196|116
Kamina|CD|-8.74|25.00|32|116
Río Gallegos|AR|-51.62|-69.22|60|116
Sandvika|NO|59.89|10.53|278|116
Riffa|BH|26.13|50.55|166|115
Badaguichiri|NE|14.52|5.37|42|115
Úzhgorod|UA|48.62|22.30|267|115
Sokodé|TG|8.98|1.13|30|115
Chelmsford|GB|51.74|0.48|270|115
Siracusa|IT|37.07|15.29|283|115
Pergamino|AR|-33.88|-60.58|54|115
Namur|BE|50.47|4.87|252|115
Tayabas|PH|14.02|121.58|196|115
Iriga|PH|13.42|123.41|196|115
Elbląg|PL|54.15|19.41|300|115
Kriukovo|RU|55.97|37.17|277|115
Swabi|PK|34.12|72.47|188|115
Turbaco|CO|10.33|-75.41|75|115
Zifta|EG|30.71|31.24|12|115
Amasya|TR|40.65|35.83|263|115
Ben Guerir|MA|32.23|-7.95|13|115
Recklinghausen|DE|51.62|7.20|250|115
Baybay|PH|10.68|124.80|196|115
Płock|PL|52.55|19.70|300|115
Lobamba|SZ|-26.45|31.21|37|115
Timbu|BT|27.47|89.63|218|115
Kiokong|PH|7.73|125.10|196|115
Ariana|TN|36.86|10.20|48|114
Malbaza|NE|13.93|5.52|42|114
Nkandla|ZA|-28.62|31.08|22|114
Tando Muhammad Khan|PK|25.12|68.54|188|114
Jaramana|SY|33.48|36.35|175|114
Maribor|SI|46.55|15.63|269|114
Alphen aan den Rijn|NL|52.13|4.65|245|114
Yeoju|KR|37.29|127.64|211|114
Morazán Sur|SV|13.70|-88.11|95|114
Machakos|KE|-1.52|37.27|40|114
Nyíregyháza|HU|47.95|21.72|254|114
Gemena|CD|3.25|19.77|27|114
Quilengues|AO|-14.08|14.08|31|114
Tawau|MY|4.24|117.89|193|114
Pattoki|PK|31.02|73.85|188|114
Barsalogho|BF|13.42|-1.06|44|114
Puli Khumri|AF|35.95|68.70|187|114
Comitán de Domínguez|MX|16.25|-92.13|120|113
Funchal|PT|32.65|-16.92|232|113
Mungo|AO|-11.84|16.22|31|113
Midyat|TR|37.42|41.35|263|113
Shahdadpur|PK|25.92|68.62|188|113
Sacheon|KR|35.23|128.36|211|113
Remscheid|DE|51.18|7.19|255|113
Mangaldán|PH|16.07|120.40|196|113
Akçakale|TR|36.71|38.95|263|113
Lefórtovo|RU|55.75|37.70|277|113
Jendouba|TN|36.50|8.78|48|113
Nevinnomyssk|RU|44.63|41.93|299|113
Coblenza|DE|50.36|7.60|255|113
Skardu|PK|35.30|75.62|188|113
Bambèye|NE|14.72|5.09|42|113
Kouga|ZA|-33.90|24.80|22|113
Dąbrowa Górnicza|PL|50.33|19.21|300|113
Tecpán Guatemala|GT|14.77|-91.00|100|113
Jisr al-Shugur|SY|35.81|36.32|175|113
Salto|UY|-31.39|-57.96|125|113
Lesedi|ZA|-26.50|28.50|22|112
Ciudad de la Costa|UY|-34.82|-55.95|125|112
Kisii|KE|-0.67|34.77|40|112
Santa Lucía|VE|10.26|-66.66|79|112
Madrid|CO|4.73|-74.26|75|112
Jaén|ES|37.77|-3.79|272|112
Kilis|TR|36.72|37.12|263|112
La Libertad|EC|-2.23|-80.90|101|112
Carmona|PH|14.32|121.05|196|112
Pochuta|GT|14.55|-91.08|100|112
Petržalka|SK|48.13|17.12|251|112
Laoag|PH|18.20|120.59|196|112
Estelí|NI|13.09|-86.36|114|112
Paarl|ZA|-33.72|18.96|22|112
Montreuil|FR|48.86|2.44|279|112
Ciudad de Cádiz|ES|36.52|-6.28|272|112
Vejle|DK|55.70|9.53|257|112
uMshwathi|ZA|-29.38|30.58|22|112
Midvaal|ZA|-26.58|28.08|22|112
Reus|ES|41.15|1.11|272|112
Tondikiwindi|NE|14.46|2.03|42|111
Gemlik|TR|40.43|29.16|263|111
Tamaské|NE|14.82|5.65|42|111
Kalfou|NE|14.86|5.51|42|111
Partido de Luján|AR|-34.57|-59.10|54|111
Roquetas de Mar|ES|36.78|-2.61|272|111
Bergisch Gladbach|DE|50.99|7.14|255|111
Gafsa|TN|34.42|8.78|48|111
Vicenza|IT|45.55|11.55|283|111
Pervouralsk|RU|56.92|59.95|225|111
Tuzla|BA|44.54|18.68|286|111
Cauayan|PH|9.97|122.62|196|111
Khushab|PK|32.29|72.35|188|111
Puerto Barrios|GT|15.73|-88.60|100|111
Fasa|IR|28.94|53.65|217|111
Rafaela|AR|-31.27|-61.48|56|111
Salamíe|SY|35.01|37.05|175|111
Franceville|GA|-1.63|13.58|29|111
Campana|AR|-34.13|-58.87|54|111
Quíbor|VE|9.93|-69.58|79|111
San Juan de Terranova|CA|47.56|-52.71|146|111
Socopó|VE|8.23|-70.82|79|111
Manzini|SZ|-26.48|31.37|37|111
Agadez|NE|16.97|7.99|42|110
El Campano ,Cordoba|CO|9.24|-75.81|75|110
Bayugan|PH|8.71|125.75|196|110
Jeongeup|KR|35.57|126.86|211|110
Asella|ET|7.95|39.13|2|110
Tinaquillo|VE|9.92|-68.30|79|110
M'saken|TN|35.73|10.58|48|110
Pisco|PE|-13.71|-76.20|110|110
Cádiz|ES|36.53|-6.30|272|110
Retalhuleu|GT|14.53|-91.68|100|110
Balanga|PH|14.68|120.53|196|110
Bernal|AR|-34.70|-58.28|54|110
uMngeni|ZA|-29.44|30.10|22|110
Marámag|PH|7.76|125.00|196|110
Birkenhead|GB|53.38|-3.02|270|110
Doncaster|GB|53.52|-1.13|270|110
Chuharkana|PK|31.74|73.83|188|110
Rotherham|GB|53.43|-1.36|270|110
Déra Ismaíl Ján|PK|31.82|70.92|188|110
Monte Grande|AR|-34.82|-58.47|54|110
Aguachica|CO|8.31|-73.62|75|110
Santiago de Veraguas|PA|8.11|-80.97|131|110
Brovarí|UA|50.51|30.79|267|109
Gualeguaychú|AR|-33.01|-58.51|54|109
Delft|NL|52.01|4.36|245|109
Médenine|TN|33.35|10.51|48|109
Caen|FR|49.18|-0.36|279|109
Ixcán|GT|15.99|-90.78|100|109
Jena|DE|50.93|11.59|250|109
Malacatán|GT|14.91|-92.06|100|109
Béja|TN|36.73|9.18|48|109
Yeongju|KR|36.82|128.63|211|109
Douliu|TW|23.71|120.54|214|109
Talísay|PH|10.73|122.97|196|109
Putrajaya|MY|2.93|101.69|192|109
Viseo|PT|40.66|-7.91|268|109
Nauján|PH|13.32|121.30|196|109
Tondikandia|NE|13.90|3.07|42|109
Balombo|AO|-12.35|14.77|31|109
Maroua II|CM|10.61|14.33|18|109
Thunder Bay|CA|48.38|-89.25|68|109
Marsa Matruh|EG|31.33|27.23|12|109
Baia Mare|RO|47.66|23.57|253|109
Chadakori|NE|13.68|6.99|42|109
La Paz Oeste|SV|13.47|-89.09|95|109
Gerona|ES|41.98|2.82|272|109
Gazaoua|NE|13.53|7.91|42|109
Muaskar|DZ|35.40|0.13|3|109
Jenchela|DZ|35.42|7.13|3|109
uMuziwabantu|ZA|-30.75|30.43|22|109
Móng Cái|VN|21.53|107.97|182|109
Usulután Norte|SV|13.48|-88.47|95|109
Lingayén|PH|16.02|120.23|196|109
Delta|CA|49.12|-122.99|156|108
Malungon|PH|6.38|125.27|196|108
Toowoomba|AU|-27.55|151.95|238|108
Alto Hospicio|CL|-20.25|-70.12|142|108
Labo|PH|14.16|122.83|196|108
San Rafael|PH|14.95|120.97|196|108
Kecskemét|HU|46.91|19.69|254|108
La Libertad Este|SV|13.67|-89.24|95|108
Liberec|CZ|50.77|15.05|281|108
Saint-Paul|RE|-21.01|55.27|313|108
Dimitrovgrad|RU|54.23|49.58|294|108
Sarh|TD|9.15|18.38|41|108
Limasol|CY|34.67|33.04|198|108
Rijeka|HR|45.33|14.43|301|108
San Miguel|CL|-33.49|-70.65|142|108
Catbalogan|PH|11.78|124.88|196|108
Bahía Farta|AO|-12.61|13.20|31|108
Castelar|AR|-34.65|-58.65|54|108
Labé|GN|11.32|-12.28|14|108
Tiáong|PH|13.95|121.32|196|108
Chaman|PK|30.92|66.46|188|108
Joyabaj|GT|14.99|-90.81|100|108
Um Kasar|IQ|30.03|47.93|165|108
Bergama|TR|39.12|27.18|263|108
La Unión Norte|SV|13.63|-87.89|95|108
Daraa|SY|32.63|36.11|175|108
Morales|GT|15.47|-88.84|100|107
Basingstoke|GB|51.26|-1.09|270|107
Ratlou|ZA|-26.08|25.08|22|107
Wa|GH|10.07|-2.50|1|107
Bolzano|IT|46.50|11.35|283|107
Tagazar|NE|13.78|2.95|42|107
Ejido|VE|8.55|-71.24|79|107
Bulan|PH|12.67|123.88|196|107
Novi Urengói|RU|66.08|76.68|220|107
Encarnación|PY|-27.33|-55.87|67|107
Mao|DO|19.56|-71.08|143|107
Erdenet|MN|49.03|104.04|221|107
Trelew|AR|-43.25|-65.31|60|107
Maipú|AR|-32.97|-68.75|59|107
Cotoca|BO|-17.75|-62.83|109|107
Guihulngan|PH|10.12|123.27|196|107
Dáet|PH|14.11|122.96|196|106
Al-Safirah|SY|36.08|37.37|175|106
Eskilstuna|SE|59.37|16.51|291|106
Halmstad|SE|56.67|12.85|291|106
Nakhon Si Thammarat|TH|8.44|99.96|168|106
Berdiansk|UA|46.76|36.79|288|106
Atfih|EG|29.41|31.25|12|106
Kulob|TJ|37.91|69.78|179|106
Terni|IT|42.56|12.65|283|106
Caaguazú|PY|-25.46|-56.02|67|106
El Limón|VE|10.30|-67.63|79|106
Dunedin|NZ|-45.87|170.50|316|106
Paniqui|PH|15.67|120.58|196|106
Argenteuil|FR|48.95|2.25|279|106
Alchevsk|UA|48.47|38.80|288|106
Contramaestre|CU|20.30|-76.25|104|106
Cusae|EG|27.44|30.82|12|106
Koszalin|PL|54.19|16.18|300|106
Idkū|EG|31.31|30.30|12|106
Nísibis|TR|37.08|41.22|263|106
Frederiksberg|DK|55.68|12.53|257|106
Lo Barnechea|CL|-33.35|-70.52|142|106
Orense|ES|42.34|-7.86|272|106
Tikrit|IQ|34.60|43.68|165|106
Subotica|RS|46.10|19.67|249|106
Cipolletti|AR|-38.93|-68.02|63|106
Departamento Chimbas|AR|-31.48|-68.53|62|106
Tarim|YE|16.05|49.00|158|106
Eupatoria|RU|45.20|33.36|299|106
Siuna|NI|13.73|-84.78|114|105
Charsadda|PK|34.15|71.73|188|105
Kordelio-Evosmos|GR|40.67|22.91|248|105
Dannhauser|ZA|-28.00|30.02|22|105
Jiva|UZ|41.38|60.36|210|105
T'Boli|PH|6.22|124.82|196|105
Yozgat|TR|39.82|34.81|263|105
Níkopol|UA|47.57|34.40|288|105
Alaşehir|TR|38.35|28.52|263|105
Sloviánsk|UA|48.85|37.61|288|105
Jamba|AO|-14.70|16.07|31|105
Al-Fao|IQ|29.98|48.47|165|105
Tréveris|DE|49.76|6.64|255|105
Seversk|RU|56.60|84.85|220|105
Mulhouse|FR|47.75|7.34|279|105
Santa Cruz|PH|6.83|125.42|196|105
Włocławek|PL|52.65|19.05|300|105
Brantford|CA|43.14|-80.26|154|105
Olanchito|HN|15.48|-86.57|152|105
Bhimdatta|NP|28.92|80.33|189|105
Monastir|TN|35.78|10.83|48|105
Sindangan|PH|8.24|123.00|196|105
Salzgitter|DE|52.15|10.36|250|104
Ga-Segonyana|ZA|-27.45|23.40|22|104
Wałbrzych|PL|50.77|16.28|300|104
Suruç|TR|36.98|38.42|263|104
Mázyr|BY|52.05|29.23|275|104
Šiauliai|LT|55.93|23.32|298|104
Kamyshin|RU|50.08|45.40|299|104
Aquin|HT|18.28|-73.40|134|104
Chorzów|PL|50.29|18.96|300|104
Telde|ES|28.00|-15.42|229|104
Piacenza|IT|45.05|9.70|283|104
Nkayi|CG|-4.18|13.29|10|104
Elistá|RU|46.32|44.27|299|104
Múrom|RU|55.58|42.05|277|104
Masbate|PH|12.37|123.62|196|104
Chatham-Kent|CA|42.40|-82.18|154|104
Séguéla|CI|7.96|-6.67|0|104
Novara|IT|45.45|8.62|283|104
Salford|GB|53.48|-2.29|270|104
Junín|AR|-34.58|-60.95|54|104
Nancy|FR|48.69|6.18|279|104
Tchicala-Tcholoanga|AO|-12.63|16.05|31|104
Uitenhage|ZA|-33.75|25.40|22|104
Wigan|GB|53.54|-2.63|270|104
Sololá|GT|14.77|-91.18|100|104
Buzău|RO|45.15|26.82|253|103
Lower Hutt|NZ|-41.22|174.92|315|103
Bumba|CD|2.19|22.46|27|103
Sabon-Guida|NE|13.93|5.90|42|103
Rivas-Vaciamadrid|ES|40.34|-3.52|272|103
Olomouc|CZ|49.59|17.25|281|103
Simiri|NE|14.14|2.14|42|103
Bendigo|AU|-36.75|144.27|242|103
Baracaldo|ES|43.30|-2.99|272|103
Gongju|KR|36.46|127.12|211|103
Noyabrsk|RU|63.20|75.45|220|103
Sangju|KR|36.42|128.16|211|103
Taitung|TW|22.76|121.14|214|103
Walvis Bay|NA|-22.95|14.51|49|103
Ahuachapán Sur|SV|13.84|-90.01|95|103
La Tablada|AR|-34.68|-58.53|54|103
Puerto Madryn|AR|-42.77|-65.04|60|103
Messaad|DZ|34.15|3.50|3|102
Siegen|DE|50.88|8.02|255|102
Mayarí|CU|20.66|-75.68|104|102
Kashmar|IR|35.24|58.47|217|102
Joünié|LB|33.97|35.62|170|102
Partido de Necochea|AR|-38.55|-58.73|54|102
Presidente Perón|AR|-34.92|-58.38|54|102
Corfú|GR|39.62|19.82|248|102
Kot Radha Kishan|PK|31.17|74.10|188|102
Sabratha|LY|32.79|12.49|47|102
Lampa|CL|-33.28|-70.90|142|102
Berdsk|RU|54.75|83.10|199|102
Dhangarhi|NP|28.71|80.58|189|102
Presidencia Roque Sáenz Peña|AR|-26.78|-60.45|64|102
Thaba Chweu|ZA|-25.08|30.58|22|102
Worcester|GB|52.19|-2.22|270|102
Shushtar|IR|32.05|48.85|217|102
Dogbo|BJ|6.80|1.78|45|102
Boryeong|KR|36.33|126.62|211|102
Kanata|CA|45.33|-75.90|154|102
Zonguldak|TR|41.45|31.78|263|102
Durrës|AL|41.31|19.45|293|102
Eastbourne|GB|50.77|0.29|270|102
Tipitapa|NI|12.20|-86.10|114|102
Pili|PH|13.56|123.27|196|102
Departamento Rivadavia|AR|-31.52|-68.60|62|102
Lo Espejo|CL|-33.53|-70.72|142|102
Tarnów|PL|50.01|20.99|300|102
Panópolis|EG|26.56|31.75|12|102
Isulan|PH|6.63|124.60|196|101
Bouza|NE|14.42|6.04|42|101
Pavlogrado|UA|48.52|35.87|288|101
Klagenfurt|AT|46.62|14.30|297|101
Moers|DE|51.46|6.62|255|101
Kousseri|CM|12.08|15.03|18|101
Aïn Oussara|DZ|35.45|2.90|3|101
Zomba|MW|-15.39|35.32|9|101
Daoukro|CI|7.06|-3.97|0|101
Lovaina|BE|50.88|4.70|252|101
Santiago de Compostela|ES|42.88|-8.53|272|101
Berisso|AR|-34.88|-57.90|54|101
Aboisso|CI|5.47|-3.20|0|101
Xirdalan|AZ|40.45|49.76|167|101
Red Deer|CA|52.27|-113.81|94|101
Kfar Saba|IL|32.19|34.91|186|101
Sittwe|MM|20.14|92.90|224|101
Novoshajtinsk|RU|47.77|39.92|299|101
Surman|LY|32.76|12.57|47|101
Partido de La Costa|AR|-36.57|-56.68|54|101
Carora|VE|10.17|-70.08|79|101
Calasiao|PH|16.02|120.37|196|101
Lae|PG|-6.73|147.00|333|101
Ancona|IT|43.62|13.52|283|101
Rosarito|MX|32.36|-117.05|153|101
Ahar|IR|38.48|47.07|217|101
Goudoumaria|NE|13.71|11.19|42|101
Masjed Soleiman|IR|31.96|49.29|217|100
Diourbel|SN|14.65|-16.23|15|100
Alaminos|PH|16.16|119.98|196|100
Taurirt|MA|34.41|-2.89|13|100
Libertad|AR|-34.69|-58.69|54|100
Cazombo|AO|-11.91|22.92|31|100
Songo|CU|20.17|-75.65|104|100
Kaiserslautern|DE|49.44|7.77|255|100
Boconó|VE|9.25|-70.25|79|100
Pavlos Melas|GR|40.68|22.96|248|100
Lugo|ES|43.01|-7.56|272|100
Renala Khurd|PK|30.88|73.60|188|100
Ras Gharib|EG|28.36|33.08|12|100
Zahlé|LB|33.84|35.91|170|100
Punta de Mata|VE|9.69|-63.61|79|100
Mumias|KE|0.33|34.48|40|100
Pouytenga|BF|12.25|-0.43|44|100
Maruleng|ZA|-24.35|30.95|22|100
Otón|PH|10.69|122.47|196|100
Huaral|PE|-11.50|-77.21|110|100
Bislig|PH|8.21|126.32|196|100
Nanaimo|CA|49.16|-123.94|156|100
Gütersloh|DE|51.90|8.38|250|100
Sayaxché|GT|16.52|-90.18|100|100
Lorca|ES|37.68|-1.70|272|100
Saé Saboua|NE|13.58|7.36|42|100
Talara|PE|-4.58|-81.27|110|100
Cuscatlán Norte|SV|13.94|-89.03|95|100
Sonsonate Norte|SV|13.78|-89.74|95|100
Agnibilékrou|CI|7.13|-3.20|0|100
Saint-Jean-sur-Richelieu|CA|45.31|-73.25|154|99
Santa Cruz del Quiché|GT|15.05|-91.25|100|99
Miryang|KR|35.49|128.75|211|99
Wakefield|GB|53.68|-1.50|270|99
San Vicente Sur|SV|13.64|-88.78|95|99
Trincomalee|LK|8.57|81.23|174|99
Malambo|CO|10.86|-74.78|75|99
Áchinsk|RU|56.28|90.50|191|99
Las Rozas de Madrid|ES|40.49|-3.87|272|99
Valongo|PT|41.18|-8.50|268|99
Växjö|SE|56.88|14.80|291|99
Burzaco|AR|-34.82|-58.37|54|99
Údine|IT|46.07|13.23|283|99
Pisa|GR|37.64|21.65|248|99
Tourcoing|FR|50.72|3.16|279|99
Ourno|NE|14.30|6.45|42|99
Dera Allah Yar|PK|28.42|68.17|188|99
Bender|MD|46.83|29.45|256|99
Senahú|GT|15.42|-89.82|100|99
Cavite|PH|14.48|120.90|196|99
M’lang|PH|6.95|124.88|196|99
Hanau|DE|50.13|8.92|255|99
Torrevieja|ES|37.98|-0.68|272|99
Goya|AR|-29.13|-59.25|56|99
Bridgetown|BB|13.10|-59.62|71|99
Sérguiev Posad|RU|56.30|38.13|277|98
San Ignacio de Sabaneta|DO|19.48|-71.35|143|98
Lethbridge|CA|49.69|-112.83|87|98
Lund|SE|55.71|13.20|291|98
Roubaix|FR|50.69|3.18|279|98
Upata|VE|8.01|-62.40|79|98
Babahoyo|EC|-1.82|-79.52|101|98
Partido de San Vicente|AR|-35.02|-58.42|54|98
Hildesheim|DE|52.15|9.95|250|98
Balambán|PH|10.47|123.78|196|98
San Cugat del Vallés|ES|41.47|2.09|272|98
Gerona|PH|15.61|120.60|196|98
Schwerin|DE|53.63|11.41|250|98
Kamloops|CA|50.68|-120.34|156|98
Chía|CO|4.86|-74.05|75|98
Villa María|AR|-32.41|-63.23|56|98
Nanterre|FR|48.89|2.20|279|98
Janakpur|NP|26.71|85.92|189|98
Tartu|EE|58.38|26.72|292|98
Mirebalais|HT|18.83|-72.11|134|98
Catarmán|PH|12.50|124.63|196|98
Kambar|PK|27.59|68.00|188|98
Er-Rachidía|MA|31.93|-4.42|13|98
Quilenda|AO|-10.64|14.34|31|98
Yacuíba|BO|-21.70|-63.17|109|98
San Joaquín|BO|-13.04|-64.67|109|98
Kallithea|GR|37.95|23.70|248|98
Radès|TN|36.77|10.28|48|98
Hammamet|TN|36.42|10.60|48|98
Lincoln|GB|53.25|-0.55|270|98
Randers|DK|56.46|10.04|257|98
Dongducheon|KR|37.91|127.06|211|97
Fquih Ben Salah|MA|32.50|-6.70|13|97
Yacuiba|BO|-22.01|-63.68|109|97
České Budějovice|CZ|48.97|14.47|281|97
Taunsa|PK|30.71|70.66|188|97
Modi'ín|IL|31.91|35.01|186|97
Hualien|TW|23.97|121.61|214|97
Escalante|PH|10.83|123.50|196|97
Jamundí|CO|3.26|-76.54|75|97
San Sebastián de los Reyes|ES|40.55|-3.63|272|97
Musumba|CD|-8.36|22.64|32|97
Tumbes|PE|-3.57|-80.46|110|97
Balayan|PH|13.93|120.73|196|97
Es Senia|DZ|35.65|-0.62|3|97
Kamianets-Podilskyi|UA|48.68|26.58|267|97
Arauca|CO|7.09|-70.76|75|97
Tela|HN|15.78|-87.45|152|97
Maphumulo|ZA|-29.15|31.07|22|97
Kars|TR|40.61|43.10|263|97
Cáceres|ES|39.47|-6.37|272|97
Sangolquí|EC|-0.33|-78.45|101|97
Buin|CL|-33.73|-70.75|142|97
Nantou|TW|23.92|120.68|214|97
Arezzo|IT|43.46|11.88|283|96
Moncayo|PH|7.82|126.05|196|96
Andría|IT|41.23|16.31|283|96
Ípil|PH|7.78|122.59|196|96
Osijek|HR|45.56|18.67|301|96
Lo Prado|CL|-33.43|-70.72|142|96
Thabazimbi|ZA|-24.54|27.19|22|96
Kokorou|NE|14.21|0.93|42|96
Lisichansk|UA|48.92|38.43|288|96
Mafra|PT|38.93|-9.33|268|96
Numea|NC|-22.27|166.45|328|96
López|PH|13.88|122.26|196|96
Kalisz|PL|51.76|18.08|300|96
Novokúibyshevsk|RU|53.10|49.92|284|96
Níkea|GR|37.97|23.63|248|96
Guidan Roumdji|NE|13.66|6.70|42|96
Caseros|AR|-34.62|-58.57|54|96
Viborg|DK|56.45|9.37|257|96
Tataouine|TN|32.93|10.45|48|96
Yeongcheon|KR|35.97|128.94|211|96
Hadera|IL|32.45|34.92|186|96
Arifwala|PK|30.29|73.07|188|96
Cesena|IT|44.13|12.23|283|96
Flensburgo|DE|54.78|9.44|250|96
Burdur|TR|37.72|30.28|263|95
Esslingen am Neckar|DE|48.74|9.31|255|95
Candelaria|CO|3.40|-76.35|75|95
Mons|BE|50.45|3.95|252|95
Bogo|CM|10.74|14.61|18|95
Gera|DE|50.88|12.08|250|95
Dovzhansk|UA|48.08|39.65|288|95
Cottbus|DE|51.76|14.33|250|95
Siguatepeque|HN|14.60|-87.84|152|95
Pésaro|IT|43.91|12.91|283|95
Sidi Slimane|MA|34.26|-5.93|13|95
Mijas|ES|36.60|-4.64|272|95
Herzliya|IL|32.16|34.84|186|95
Lindi|TZ|-10.00|39.71|16|95
Al Bahah|SA|20.01|41.47|208|95
Daanbantayan|PH|11.25|124.00|196|95
Rubio|VE|7.70|-72.35|79|95
Moca|DO|19.38|-70.52|143|95
Ocotlán|MX|20.35|-102.77|70|95
Cereté|CO|8.89|-75.79|75|95
San Martín Jilotepeque|GT|14.78|-90.79|100|95
Torres Vedras|PT|39.08|-9.27|268|95
Bouna|CI|9.27|-3.00|0|95
Legnica|PL|51.21|16.16|300|95
Dan-Issa|NE|13.21|7.26|42|95
Lemery|PH|13.88|120.91|196|95
Székesfehérvár|HU|47.19|18.41|254|95
Düren|DE|50.80|6.48|255|95
San Joaquín|CL|-33.50|-70.62|142|94
Loulé|PT|37.14|-8.02|268|94
Amstelveen|NL|52.30|4.86|245|94
Villa Luzuriaga|AR|-34.67|-58.58|54|94
Najicheván|AZ|39.21|45.41|167|94
Hradec Kralové|CZ|50.21|15.83|281|94
Ciudad de Yilan|TW|24.75|121.75|214|94
Lecce|IT|40.35|18.17|283|94
Bath|GB|51.38|-2.36|270|94
Bauán|PH|13.79|121.01|196|94
Vitry-sur-Seine|FR|48.79|2.39|279|94
Asnières-sur-Seine|FR|48.91|2.29|279|94
Quinta Normal|CL|-33.45|-70.70|142|94
Alessandria|IT|44.91|8.62|283|94
Chiantla|GT|15.36|-91.46|100|94
Oued Zem|MA|32.86|-6.57|13|94
Guidan Sori|NE|13.53|6.90|42|94
Leeuwarden|NL|53.20|5.78|245|94
Guadalajara|ES|40.63|-3.17|272|94
Fuyaira|AE|25.12|56.33|178|94
Şırnak|TR|37.52|42.46|263|93
Overstrand|ZA|-34.42|19.33|22|93
Créteil|FR|48.78|2.45|279|93
San Fernando|ES|36.47|-6.20|272|93
Lebac|PH|6.63|124.07|196|93
Gothèye|NE|13.86|1.57|42|93
Tchadoua|NE|13.55|7.45|42|93
Kolding|DK|55.49|9.47|257|93
Râmnicu Vâlcea|RO|45.10|24.38|253|93
Villa Gobernador Gálvez|AR|-33.03|-60.63|54|93
Galle|LK|6.03|80.22|174|93
Kwekwe|ZW|-18.92|29.98|21|93
Ludwigsburg|DE|48.90|9.19|255|93
La Marsa|TN|36.88|10.33|48|93
Ciudad Evita|AR|-34.73|-58.53|54|93
Viana do Castelo|PT|41.70|-8.83|268|93
Boundiali|CI|9.52|-6.48|0|93
La Reina|CL|-33.45|-70.55|142|93
La Spezia|IT|44.11|9.83|283|93
Tamanrasset|DZ|22.79|5.52|3|93
Helmond|NL|51.48|5.66|245|93
Tubinga|DE|48.52|9.06|255|93
Naju|KR|35.03|126.72|211|93
El Viejo|NI|12.66|-87.17|114|92
Pardubice|CZ|50.04|15.78|281|92
Tulkarem|PS|32.31|35.03|181|92
Cornellá de Llobregat|ES|41.35|2.07|272|92
Yumbo|CO|3.58|-76.49|75|92
Aviñón|FR|43.95|4.81|279|92
La Paz Este|SV|13.51|-88.87|95|92
Filingué|NE|14.35|3.32|42|92
Barletta|IT|41.32|16.28|283|92
San Carlos|VE|9.65|-68.58|79|92
Victoria|CA|48.42|-123.37|156|92
Kakamega|KE|0.28|34.75|40|92
Hualpén|CL|-36.78|-73.08|142|92
Pickering|CA|43.91|-79.13|154|92
Barreiro|PT|38.66|-9.07|268|92
Turkmenbashi|TM|40.01|52.99|163|92
Brossard|CA|45.47|-73.45|154|92
Satu Mare|RO|47.79|22.89|253|92
Piranshahr|IR|36.69|45.14|217|92
Gátchina|RU|59.57|30.12|277|92
Samālūṭ|EG|28.31|30.71|12|91
Witten|DE|51.43|7.33|255|91
El Ejido|ES|36.78|-2.82|272|91
Aveiro|PT|40.64|-8.66|268|91
San Francisco Solano|AR|-34.77|-58.32|54|91
Iserlohn|DE|51.38|7.67|250|91
Mosquera|CO|4.71|-74.23|75|91
Hilversum|NL|52.23|5.18|245|91
San Ramón de la Nueva Orán|AR|-23.14|-64.32|57|91
Colombes|FR|48.92|2.25|279|91
Sikensi|CI|5.68|-4.58|0|91
Agua Prieta|MX|31.33|-109.55|105|91
Maple Ridge|CA|49.22|-122.60|156|91
Layyah|PK|30.97|70.95|188|91
Horsens|DK|55.86|9.84|257|91
Bălți|MD|47.76|27.93|256|91
Torrente|ES|39.44|-0.47|272|91
Grudziądz|PL|53.49|18.75|300|91
Ústí nad Labem|CZ|50.66|14.04|281|91
Chiclana de la Frontera|ES|36.42|-6.15|272|91
Solwezi|ZM|-12.18|26.40|33|91
Caimbambo|AO|-13.02|14.00|31|91
Cambambe|AO|-9.74|14.49|31|91
Silkeborg|DK|56.18|9.55|257|91
Pisa|IT|43.72|10.40|283|91
Katiola|CI|8.13|-5.10|0|91
Çankırı|TR|40.60|33.62|263|91
Mayahi|NE|13.95|7.67|42|91
Vanadzor|AM|40.81|44.49|226|91
Sahagún|CO|8.95|-75.45|75|90
Montelíbano|CO|7.97|-75.42|75|90
La Libertad|CO|7.89|-72.48|75|90
Tumeremo|VE|7.30|-61.50|79|90
Valjevo|RS|44.27|19.89|249|90
Donghae|KR|37.52|129.11|211|90
Hasselt|BE|50.93|5.34|252|90
Caucasia|CO|7.98|-75.20|75|90
Peñaflor|CL|-33.62|-70.92|142|90
Jalalpur Jattan|PK|32.64|74.20|188|90
Wajir|KE|1.75|40.06|40|90
Santa Ana Norte|SV|14.33|-89.45|95|90
Ocaña|CO|8.25|-73.36|75|90
Botoșani|RO|47.75|26.67|253|90
Shahdadkot|PK|27.85|67.90|188|90
Maarat an-Numan|SY|35.64|36.67|175|90
El Puerto de Santa María|ES|36.60|-6.24|272|90
Poitiers|FR|46.58|0.34|279|90
Tocoa|HN|15.66|-86.00|152|90
Beit Lahia|PS|31.55|34.50|180|90
Tamou|NE|12.76|2.18|42|90
Pozuelo de Alarcón|ES|40.44|-3.81|272|90
Olavarría|AR|-36.90|-60.33|54|90
San José Pinula|GT|14.54|-90.41|100|90
eDumbe|ZA|-27.42|30.82|22|90
Glyfada|GR|37.88|23.75|248|90
Gyzylarbat|TM|38.98|56.28|163|90
Cantaura|VE|9.30|-64.36|79|90
Joe Morolong|ZA|-26.84|22.94|22|90
Conda|AO|-11.11|14.34|31|89
Prijedor|BA|44.97|16.70|286|89
Akyazı|TR|40.68|30.63|263|89
Bolgatanga|GH|10.79|-0.85|1|89
Villa Hermosa|DO|18.58|-68.98|143|89
Dartmouth|CA|44.67|-63.57|103|89
Humpata|AO|-15.01|13.37|31|89
Pistoya|IT|43.93|10.92|283|89
Guidonia Montecelio|IT|42.00|12.73|283|89
Manas|KG|40.94|72.99|171|89
Ratingen|DE|51.30|6.85|255|89
As Salt|JO|32.04|35.73|160|89
Paredes|PT|41.20|-8.33|268|89
Ibohamane|NE|14.80|5.93|42|89
Toumodi|CI|6.56|-5.02|0|89
Gießen|DE|50.58|8.67|255|89
San Luis|CU|20.19|-75.85|104|88
Bhakkar|PK|31.63|71.07|188|88
La Grita|VE|8.13|-71.98|79|88
Aïn M'lila|DZ|36.04|6.57|3|88
Lucca|IT|43.85|10.52|283|88
Nasser|EG|29.15|31.13|12|88
Aubervilliers|FR|48.91|2.38|279|88
La Libertad Norte|SV|13.83|-89.27|95|88
Ben Arous|TN|36.75|10.22|48|88
Reconquista|AR|-29.14|-59.64|56|88
Suva|FJ|-18.13|178.44|319|88
Karma|NE|13.67|1.81|42|88
Guidan Amoumoune|NE|14.26|7.39|42|88
Jaffna|LK|9.66|80.02|174|88
Mogoditshane|BW|-24.63|25.87|20|88
Niagara Falls|CA|43.12|-79.07|154|88
Pleven|BG|43.41|24.62|290|88
Repentigny|CA|45.73|-73.47|154|88
Al Wakrah|QA|25.18|51.61|205|88
Sassandra|CI|4.95|-6.08|0|88
Toledo|ES|39.87|-4.03|272|88
Panevėžys|LT|55.73|24.36|298|88
Maiquetía|VE|10.60|-66.98|79|88
Arona|ES|28.10|-16.68|229|88
Jagüey Grande|CU|22.53|-81.13|104|88
Słupsk|PL|54.47|17.03|300|88
Ixelles|BE|50.83|4.37|252|88
Aulnay-sous-Bois|FR|48.94|2.49|279|88
Herning|DK|56.13|8.98|257|88
Chester|GB|53.20|-2.88|270|88
Consolación del Sur|CU|22.51|-83.52|104|88
Palimé|TG|6.91|0.63|30|87
Santa Catarina Pinula|GT|14.56|-90.49|100|87
Nahualá|GT|14.84|-91.32|100|87
Chongoroi|AO|-13.57|13.95|31|87
Walter Sisulu|ZA|-30.68|26.70|22|87
Depalpur|PK|30.67|73.65|188|87
Houndé|BF|11.50|-3.52|44|87
Worms|DE|49.63|8.36|255|87
Malinas|BE|51.03|4.48|252|87
Sefrú|MA|33.83|-4.83|13|87
Marl|DE|51.67|7.12|250|87
Jaworzno|PL|50.20|19.27|300|87
Longonjo|AO|-12.91|15.25|31|87
Maldonado|UY|-34.91|-54.96|125|87
Melilla|ES|35.28|-2.95|272|87
Bainet|HT|18.18|-72.75|134|87
Concepción del Uruguay|AR|-32.48|-58.23|54|87
Cárdenas|CU|23.04|-81.20|104|87
Constanza|DE|47.66|9.18|255|87
Yoro|HN|15.14|-87.12|152|87
Belladère|HT|18.85|-71.78|134|87
Kungsbacka|SE|57.48|12.07|291|87
Tucupita|VE|9.06|-62.05|79|86
Artemisa|CU|22.81|-82.76|104|86
Nakhon Sawan|TH|15.71|100.14|168|86
Hassi Bahbah|DZ|35.07|3.03|3|86
Isla de la Juventud|CU|21.75|-82.85|104|86
Zwickau|DE|50.72|12.50|250|86
Odienné|CI|9.50|-7.57|0|86
Treviso|IT|45.67|12.25|283|86
Dunkerque|FR|51.04|2.38|279|86
Vila do Conde|PT|41.35|-8.75|268|86
San Antonio|CL|-33.58|-71.61|142|86
Lucerna|CH|47.05|8.31|302|86
Roskilde|DK|55.65|12.10|257|86
La Libertad|GT|16.79|-90.12|100|86
Vélez-Málaga|ES|36.78|-4.10|272|86
La Victoria|DO|18.59|-69.84|143|86
Djiratawa|NE|13.41|7.14|42|86
Valdemoro|ES|40.19|-3.67|272|86
Miaoli|TW|24.57|120.82|214|86
La Libertad Costa|SV|13.49|-89.32|95|86
Selva Alegre|PE|-16.38|-71.52|110|86
Chiguayante|CL|-36.92|-73.02|142|86
Lünen|DE|51.62|7.52|250|86
Chalatenango Centro|SV|14.13|-89.29|95|86
Volos|GR|39.36|22.94|248|86
Kharian|PK|32.81|73.86|188|86
San Pedro Sacatepéquez|GT|14.97|-91.78|100|86
San Baudilio de Llobregat|ES|41.35|2.04|272|86
Béoumi|CI|7.67|-5.58|0|86
Karakol|KG|42.49|78.39|171|86
Tafí Viejo|AR|-26.73|-65.27|64|86
El Bayadh|DZ|33.68|1.02|3|86
Mukáchevo|UA|48.44|22.71|267|86
San Fernando|PE|-8.40|-74.54|110|86
Moroni|KM|-11.70|43.25|307|85
Caldas|CO|6.09|-75.64|75|85
Vitacura|CL|-33.40|-70.60|142|85
Kanan-Bakaché|NE|13.86|7.83|42|85
San Miguel Oeste|SV|13.51|-88.35|95|85
Chiquinquirá|CO|5.62|-73.82|75|85
Fuengirola|ES|36.54|-4.62|272|85
Gwacheon|KR|37.43|126.99|211|85
Monte Chingolo|AR|-34.73|-58.35|54|85
Saint-Pierre|RE|-21.34|55.48|313|85
Puerto Maldonado|PE|-12.60|-69.18|110|85
Derry|GB|54.99|-7.34|270|85
Bankilare|NE|14.58|0.73|42|85
Anapa|RU|44.89|37.32|299|85
Talavera de la Reina|ES|39.97|-4.83|272|85
Kattaqo‘rg‘on|UZ|39.90|66.27|210|85
Busto Arsizio|IT|45.61|8.85|283|85
Hetauda|NP|27.42|85.03|189|85
Bartın|TR|41.63|32.34|263|85
Khemis Miliana|DZ|36.26|2.20|3|85
Orihuela|ES|38.09|-0.95|272|85
Honiara|SB|-9.43|159.95|321|85
Sabanalarga|CO|10.63|-74.92|75|84
Apolinópolis Parva|EG|25.92|32.75|12|84
Villa Altagracia|DO|18.67|-70.17|143|84
Newmarket|CA|44.06|-79.45|154|84
Limbe|CM|4.02|9.22|18|84
Chigorodó|CO|7.67|-76.68|75|84
Victor Khanye|ZA|-26.13|28.77|22|84
Concepción Tutuapa|GT|15.28|-91.78|100|84
Kifa|MR|16.62|-11.40|43|84
Hendek|TR|40.80|30.75|263|84
Versalles|FR|48.80|2.13|279|84
Daraya|SY|33.46|36.24|175|84
Al-Tabqa|SY|35.83|38.55|175|84
Uccle|BE|50.80|4.33|252|84
El Milia|DZ|36.75|6.27|3|84
Mazatenango|GT|14.53|-91.50|100|84
Chilliwack|CA|49.17|-121.95|156|84
Tiassalé|CI|5.90|-4.82|0|84
Santa Cruz de Barahona|DO|18.21|-71.10|143|84
Dessau|DE|51.83|12.25|250|84
Minden|DE|52.29|8.92|250|84
Fiumicino|IT|41.77|12.23|283|84
Ceuta|ES|35.89|-5.30|272|84
Nizwa|OM|22.93|57.53|197|84
Konotop|UA|51.24|33.21|267|84
Tarudant|MA|30.47|-8.88|13|83
Baglán|AF|36.13|68.70|187|83
Chaguanas|TT|10.51|-61.41|135|83
São Vicente|CV|16.85|-24.97|230|83
Galway|IE|53.27|-9.05|258|83
Nazaret|IL|32.70|35.30|186|83
Kingisepp|RU|59.37|28.60|277|83
Pontevedra|ES|42.43|-8.65|272|83
Ashford|GB|51.15|0.87|270|83
Gabi|NE|13.24|7.07|42|83
Norderstedt|DE|53.71|10.01|250|83
Como|IT|45.81|9.09|283|83
Gandía|ES|38.97|-0.18|272|83
Cotorro|CU|23.03|-82.25|104|83
Pori|FI|61.49|21.80|261|83
Gnjilane|XK|42.47|21.47|249|83
Lodwar|KE|3.12|35.60|40|83
Esauira|MA|31.51|-9.77|13|83
David|PA|8.44|-82.42|131|83
Courbevoie|FR|48.90|2.25|279|83
Rueil-Malmaison|FR|48.88|2.19|279|83
Rubí|ES|41.49|2.03|272|83
Aeroport|RU|55.79|37.56|277|83
Drummondville|CA|45.88|-72.48|154|83
Jastrzębie-Zdrój|PL|49.95|18.58|300|83
Santa Cruz de Yojoa|HN|14.98|-87.89|152|83
Venado Tuerto|AR|-33.75|-61.97|56|83
Peć|RS|42.66|20.29|249|83
Ushuaia|AR|-54.81|-68.31|65|83
Rivera|UY|-30.90|-55.54|125|83
Mian Channu|PK|30.44|72.35|188|83
Rivadavia|AR|-33.18|-68.47|59|83
Le Tampon|RE|-21.28|55.52|313|83
Chelghoum Laïd|DZ|36.16|6.17|3|83
Bhalwai|PK|32.27|72.90|188|83
Mussende|AO|-10.51|16.01|31|83
El Estor|GT|15.53|-89.35|100|82
Loga|NE|13.61|3.24|42|82
Catanzaro|IT|38.91|16.59|283|82
Sabaneta|CO|6.15|-75.61|75|82
El Tuma-La Dalia|NI|13.14|-85.73|114|82
Næstved|DK|55.25|11.67|257|82
Yerba Buena|AR|-26.82|-65.32|64|82
Saint-Jérôme|CA|45.78|-74.00|154|82
Nueva Concepción|GT|14.20|-91.30|100|82
Dr Beyers Naudé|ZA|-32.26|24.87|22|82
Velbert|DE|51.34|7.04|255|82
Uman|UA|48.75|30.22|267|82
St Albans|GB|51.76|-0.34|270|82
Inhambane|MZ|-23.86|35.38|35|82
Bekobod|UZ|40.23|69.23|215|82
Tacaná|GT|15.24|-92.07|100|82
Makana|ZA|-33.28|26.52|22|82
Maquassi Hills|ZA|-27.25|26.00|22|82
Ratodero|PK|27.80|68.29|188|82
Ciudad Satelite|PE|-16.43|-71.52|110|82
Bhaktapur|NP|27.67|85.43|189|82
Bilecik|TR|40.14|29.98|263|82
Gimje|KR|35.80|126.89|211|82
Béziers|FR|43.34|3.22|279|82
Dar El Beïda|DZ|36.71|3.21|3|82
Palmerston North|NZ|-40.35|175.61|315|82
Paysandú|UY|-32.32|-58.09|125|81
Remedios de Escalada|AR|-34.72|-58.40|54|81
Grosseto|IT|42.77|11.11|283|81
Nowy Sącz|PL|49.62|20.70|300|81
Delmenhorst|DE|53.05|8.63|250|81
Prešov|SK|49.00|21.23|251|81
Nala|ZA|-27.62|26.44|22|81
Paita|PE|-5.09|-81.11|110|81
Yeisk|RU|46.71|38.27|299|81
Itá|PY|-25.48|-57.35|67|81
Panzós|GT|15.40|-89.64|100|81
Tecate|MX|32.57|-116.63|153|81
Baalbek|LB|34.01|36.21|170|81
Peterborough|CA|44.30|-78.32|154|81
La Louvière|BE|50.48|4.19|252|81
Manresa|ES|41.73|1.83|272|81
San José de las Lajas|CU|22.97|-82.16|104|81
Funza|CO|4.72|-74.21|75|81
Neapoli-Sykies|GR|40.65|22.95|248|81
Bríndisi|IT|40.64|17.95|283|81
Cerrillos|CL|-33.48|-70.70|142|81
Guercif|MA|34.23|-3.36|13|81
San Cristóbal Verapaz|GT|15.37|-90.48|100|81
Comitancillo|GT|15.09|-91.75|100|81
Coslada|ES|40.43|-3.56|272|81
Namwon|KR|35.41|127.39|211|80
Mackay|AU|-21.14|149.19|241|80
Pau|FR|43.30|-0.37|279|80
Stellenbosch|ZA|-33.94|18.86|22|80
Zuara|LY|32.93|12.08|47|80
Allakaye|NE|14.42|5.73|42|80
Faro|PT|37.02|-7.93|268|80
Livingston|GT|15.83|-88.75|100|80
Los Patios|CO|7.83|-72.50|75|80
San Nicolás de Flandes|BE|51.16|4.14|252|80
Neumünster|DE|54.07|9.99|250|80
Mirriah|NE|13.71|9.16|42|80
Molina de Segura|ES|38.05|-1.21|272|80
Andahuaylas|PE|-13.66|-73.38|110|80
Tal Afar|IQ|36.38|42.45|165|80
Santa Bárbara del Zulia|VE|9.00|-71.95|79|80
Zarzis|TN|33.50|11.12|48|80
Ben Gardane|TN|33.14|11.22|48|80
Tchin-Tabaraden|NE|15.90|5.80|42|80
Kırklareli|TR|41.73|27.23|263|80
Žilina|SK|49.22|18.73|251|80
Azov|RU|47.10|39.42|299|80
Drobeta-Turnu Severin|RO|44.64|22.66|253|80
La Rochela|FR|46.16|-1.15|279|80
Sokcho|KR|38.21|128.59|211|80
Chiquimula|GT|14.78|-89.53|100|80
Marsala|IT|37.80|12.43|283|80
Ruiru|KE|-1.15|36.96|40|80
Charlesbourg|CA|46.87|-71.27|123|80
Piatra Neamț|RO|46.93|26.37|253|80
Estepona|ES|36.42|-5.15|272|80
Cotuí|DO|19.06|-70.15|143|80
Tartagal|AR|-22.52|-63.80|57|80
Ezpeleta|AR|-34.75|-58.23|54|80
Mahdía|TN|35.50|11.06|48|80
Jrustalni|UA|48.12|38.95|288|80
Moncton|CA|46.09|-64.78|123|79
Yenákiieve|UA|48.23|38.21|288|79
San José de Bocay|NI|13.54|-85.54|114|79
Varese|IT|45.82|8.83|283|79
Lisala|CD|2.14|21.51|27|79
Joensuu|FI|62.60|29.76|261|79
Adjékoria|NE|14.34|6.79|42|79
Waslala|NI|13.34|-85.37|114|79
Wiwilí de Jinotega|NI|13.62|-85.82|114|79
Sesto San Giovanni|IT|45.53|9.23|283|79
Ubon Ratchathani|TH|15.23|104.86|168|79
Sadat|EG|30.42|30.57|12|79
New Westminster|CA|49.21|-122.91|156|79
Tiko|CM|4.08|9.37|18|79
Mthonjaneni|ZA|-28.58|31.38|22|79
Bistrița|RO|47.13|24.48|253|79
San Galo|CH|47.42|9.38|302|79
Kouvola|FI|60.87|26.70|261|79
Tambacounda|SN|13.77|-13.67|15|79
Nakhon Pathom|TH|13.82|100.06|168|79
Mainé Soroa|NE|13.52|12.03|42|79
El Carmen de Bolívar|CO|9.72|-75.12|75|79
Villa Celina|AR|-34.70|-58.48|54|79
Arlit|NE|18.73|7.38|42|79
Dabakala|CI|8.37|-4.43|0|79
Torre del Greco|IT|40.79|14.40|283|79
Santa Lucía de Tirajana|ES|27.91|-15.54|229|79
Cobija|BO|-11.02|-68.75|109|79
Cuvango|AO|-14.47|16.30|31|79
Moita|PT|38.65|-8.98|268|79
Benalmádena|ES|36.60|-4.55|272|78
Queluz|PT|38.76|-9.25|268|78
Kambove|CD|-10.87|26.60|32|78
Cherbourg-en-Cotentin|FR|49.64|-1.62|279|78
Manbiŷ|SY|36.53|37.95|175|78
San Pedro Pinula|GT|14.67|-89.85|100|78
Haskovo|BG|41.93|25.57|290|78
Viersen|DE|51.26|6.39|255|78
Chitembo|AO|-13.51|16.75|31|78
Slagelse|DK|55.40|11.35|257|78
Dan-Kassari|NE|13.72|4.38|42|78
Portimão|PT|37.13|-8.53|268|78
Riberalta|BO|-11.01|-66.07|109|78
Mérignac|FR|44.84|-0.65|279|78
Tajaé|NE|14.21|5.27|42|78
Champigny-sur-Marne|FR|48.82|2.52|279|78
Baracoa|CU|20.34|-74.50|104|78
Baljash|KZ|46.85|75.00|159|78
Banda del Río Salí|AR|-26.83|-65.17|64|78
Fray Bartolomé de las Casas|GT|15.85|-89.87|100|78
Sliven|BG|42.68|26.33|290|78
Oberá|AR|-27.48|-55.13|54|78
Laem Chabang|TH|13.09|100.92|168|78
Karofane|NE|14.31|6.16|42|78
Cortrique|BE|50.83|3.27|252|78
Antibes|FR|43.58|7.12|279|78
Phuket|TH|7.89|98.40|168|78
Rheine|DE|52.28|7.43|250|78
Daugavpils|LV|55.87|26.52|282|77
Grand-Lahou|CI|5.13|-5.02|0|77
Alcalá de Guadaíra|ES|37.33|-5.85|272|77
Palencia|ES|42.02|-4.53|272|77
San Luis|GT|16.20|-89.44|100|77
Nebaj|GT|15.41|-91.15|100|77
Benidorm|ES|38.53|-0.13|272|77
Jelenia Góra|PL|50.90|15.73|300|77
Latacunga|EC|-0.93|-78.62|101|77
Bamberg|DE|49.89|10.89|255|77
Palmela|PT|38.57|-8.90|268|77
Nagua|DO|19.38|-69.85|143|77
Berbérati|CF|4.27|15.78|6|77
Ebolowa|CM|2.92|11.15|18|77
Sirte|LY|31.20|16.60|47|77
Ciudad Real|ES|38.98|-3.92|272|77
Greater Kokstad|ZA|-30.30|29.33|22|77
Pitoa|CM|9.38|13.53|18|77
Prince George|CA|53.92|-122.75|90|77
Endumeni|ZA|-28.17|30.30|22|77
Caledon|CA|43.87|-80.00|154|77
Saint-Maur-des-Fossés|FR|48.80|2.49|279|77
Dschang|CM|5.45|10.05|18|77
Abéché|TD|13.83|20.83|41|76
Khemis El Khechna|DZ|36.65|3.33|3|76
Armant|EG|25.62|32.53|12|76
Safo|NE|13.42|7.11|42|76
Szombathely|HU|47.23|16.63|254|76
Modi'in Illit|PS|31.93|35.04|181|76
Siedlce|PL|52.18|22.28|300|76
Ajaccio|FR|41.93|8.74|279|76
Sarkin Haoussa|NE|13.84|7.59|42|76
Bela-Bela|ZA|-24.92|28.25|22|76
Steglitz|DE|52.47|13.33|250|76
Mbabane|SZ|-26.32|31.13|37|76
Tan-Tan|MA|28.43|-11.10|13|76
Padre Las Casas|CL|-38.79|-72.58|142|76
Kahror Pakka|PK|29.62|71.92|188|76
Oleksandria|UA|48.67|33.12|267|76
Torbeck|HT|18.17|-73.82|134|76
Paterna|ES|39.50|-0.44|272|76
Jalapa|NI|13.92|-86.13|114|76
Belle-Anse|HT|18.23|-72.07|134|76
Swakopmund|NA|-22.67|14.53|49|76
Azul|AR|-36.78|-59.85|54|76
Partido de Azul|AR|-36.80|-59.85|54|76
Houmt El Souk|TN|33.87|10.85|48|76
Karasu|TR|41.10|30.69|263|76
El Espinal|CO|4.15|-74.88|75|76
Abala|NE|14.93|3.43|42|76
Guecho|ES|43.34|-3.01|272|76
Kádievka|UA|48.55|38.64|288|76
Troisdorf|DE|50.82|7.16|255|76
Lod|IL|31.97|34.89|186|76
Eldorado|AR|-26.40|-54.63|54|76
San José de Guanipa|VE|8.88|-64.15|79|76
Gladbeck|DE|51.57|6.98|255|76
San Pedro|AR|-33.68|-59.67|54|76
Arjona|CO|10.26|-75.34|75|76
Jocotán|GT|14.82|-89.38|100|76
Borås|SE|57.72|12.95|291|76
Aín Temushent|DZ|35.30|-1.14|3|76
Avilés|ES|43.56|-5.92|272|76
Fort-de-France|MQ|14.60|-61.07|117|76
Jableh|SY|35.36|35.92|175|76
Ramla|IL|31.93|34.86|186|76
Kawartha Lakes|CA|44.59|-78.83|154|75
Carlisle|GB|54.89|-2.94|270|75
Bareg|SA|18.93|41.94|208|75
Wilhelmshaven|DE|53.53|8.11|250|75
Nitra|SK|48.31|18.09|251|75
Santo Tomé|AR|-31.67|-60.77|56|75
Acacías|CO|3.99|-73.76|75|75
Nekemte|ET|9.08|36.55|2|75
Cinisello Balsamo|IT|45.55|9.22|283|75
Tissemsilt|DZ|35.61|1.81|3|75
Bunbury|AU|-33.33|115.64|243|75
Sehwan|PK|26.42|67.86|188|75
Teyateyaneng|LS|-29.15|27.73|36|75
Rioja|PE|-6.06|-77.17|110|75
Sidi Kacem|MA|34.23|-5.72|13|75
Palma|MZ|-10.78|40.48|35|75
Cabañas Oeste|SV|13.84|-88.85|95|75
Calarcá|CO|4.53|-75.64|75|75
Beauport|CA|46.87|-71.18|123|75
Arba Minch|ET|6.03|37.55|2|75
Palencia|GT|14.67|-90.36|100|75
Aprilia|IT|41.58|12.65|283|75
Dorsten|DE|51.66|6.96|250|75
La Paz|AR|-30.74|-59.64|56|75
Darjan|MN|49.49|105.92|221|75
Sønderborg|DK|54.92|9.78|257|75
Marigot|HT|18.23|-72.32|134|75
Skellefteå|SE|64.75|20.95|291|75
Zlín|CZ|49.23|17.67|281|75
Mirpur Mathelo|PK|28.02|69.55|188|75
Saint-Nazaire|FR|47.27|-2.21|279|75
Gentofte|DK|55.75|12.55|257|75
Corigliano-Rossano|IT|39.58|16.58|283|75
Lüneburg|DE|53.25|10.41|250|75
Arnsberg|DE|51.40|8.06|250|74
Detmold|DE|51.94|8.88|250|74
Asab|ER|13.01|42.74|4|74
Cannes|FR|43.55|7.02|279|74
Bongouanou|CI|6.65|-4.20|0|74
LaSalle|CA|45.43|-73.66|154|74
Pozzuoli|IT|40.82|14.12|283|74
Uspantán|GT|15.35|-90.87|100|74
Çinar|TR|37.73|40.41|263|74
Mankono|CI|8.05|-6.18|0|74
Airdrie|CA|51.29|-114.01|94|74
Huechuraba|CL|-33.35|-70.67|142|74
Ragusa|IT|36.92|14.73|283|74
Pedro Brand|DO|18.57|-70.09|143|74
Ra'anana|IL|32.18|34.87|186|74
Brandemburgo|DE|52.41|12.55|250|74
Lat Luang|TH|13.63|100.53|168|74
Cunhinga|AO|-12.23|16.78|31|74
Gouré|NE|13.98|10.26|42|74
Asti|IT|44.90|8.21|283|74
Al-Kāf|TN|36.17|8.70|48|74
Tsernaoua|NE|13.89|5.34|42|74
Drohóbych|UA|49.35|23.50|267|74
Majadahonda|ES|40.47|-3.87|272|74
Linares|CL|-35.85|-71.60|142|74
Copacabana|CO|6.35|-75.51|75|74
Marburgo|DE|50.82|8.77|255|74
Târgu Jiu|RO|45.03|23.27|253|74
Pančevo|RS|44.87|20.65|249|73
Aschaffenburg|DE|49.97|9.15|255|73
Chalatenango Sur|SV|14.04|-88.94|95|73
Quillota|CL|-32.88|-71.25|142|73
Lappeenranta|FI|61.06|28.19|261|73
Fada N'Gourma|BF|12.05|0.37|44|73
Shakargarh|PK|32.26|75.16|188|73
Édéa II|CM|3.80|10.13|18|73
Nabeul|TN|36.45|10.74|48|73
Casoria|IT|40.90|14.30|283|73
Sipilou|CI|7.87|-8.10|0|73
Banská Bystrica|SK|48.74|19.15|251|73
Moa|CU|20.66|-74.94|104|73
Bocholt|DE|51.83|6.62|250|73
Berdíchiv|UA|49.89|28.60|267|73
Sagunto|ES|39.68|-0.28|272|73
Santa Rosa de Cabal|CO|4.87|-75.62|75|73
Sharm el-Sheij|EG|27.92|34.33|12|73
Partido de Mercedes|AR|-34.67|-59.43|54|73
Noisy-le-Grand|FR|48.84|2.56|279|73
San Vicente del Caguán|CO|2.12|-74.77|75|73
La Dorada|CO|5.45|-74.66|75|73
Bayreuth|DE|49.95|11.58|250|73
Departamento Pocito|AR|-31.65|-68.55|62|73
Konstantínovka|UA|48.53|37.72|288|73
Caserta|IT|41.07|14.33|283|73
Yefren|LY|32.06|12.53|47|73
Myslowice|PL|50.21|19.15|300|73
Dabola|GN|10.75|-11.12|14|73
Nepalgunj|NP|28.05|81.62|189|73
Yangiyo'l|UZ|41.11|69.05|215|72
Samborondón|EC|-1.96|-79.73|101|72
Drancy|FR|48.92|2.44|279|72
Pylaia-Chortiatis|GR|40.58|23.03|248|72
Póvoa de Varzim|PT|41.39|-8.76|268|72
Castrop-Rauxel|DE|51.55|7.32|250|72
Sarnia|CA|42.97|-82.41|154|72
Bagaroua|NE|14.64|4.35|42|72
Abancay|PE|-13.63|-72.88|110|72
Palín|GT|14.40|-90.70|100|72
Güigüe|VE|10.08|-67.78|79|72
Ngqushwa|ZA|-33.19|27.20|22|72
Tibati|CM|6.47|12.62|18|72
San Pedro de Jujuy|AR|-24.23|-64.87|57|72
Sault Ste. Marie|CA|46.53|-84.35|154|72
San Miguel Norte|SV|13.77|-88.27|95|72
Yalta|RU|44.50|34.16|299|72
Bella Vista|AR|-34.56|-58.69|54|72
Colón|CU|22.72|-80.91|104|72
Shostka|UA|51.87|33.48|267|72
San Andrés|CO|12.58|-81.70|75|72
Attantané|NE|14.04|7.52|42|72
Landshut|DE|48.54|12.15|255|72
La Lima|HN|15.44|-87.93|152|72
Pavía|IT|45.19|9.15|283|72
Čačak|RS|43.89|20.35|249|72
Mungyeong|KR|36.59|128.20|211|72
Madarounfa|NE|13.31|7.16|42|72
Marusi|GR|38.05|23.80|248|72
Patzún|GT|14.68|-91.02|100|72
Sambrial|PK|32.48|74.35|188|72
Piła|PL|53.15|16.73|300|72
Villa Carlos Paz|AR|-31.40|-64.52|56|72
Penafiel|PT|41.20|-8.28|268|72
Ponta Delgada|PT|37.74|-25.67|227|72
Dogondoutchi|NE|13.65|4.03|42|72
Florida|CU|21.53|-78.22|104|72
Téra|NE|14.01|0.75|42|72
Aksu, Antalya|TR|36.95|30.85|263|72
Villanueva y Geltrú|ES|41.22|1.73|272|72
Érd|HU|47.38|18.92|254|72
Mitrovica|RS|42.88|20.87|249|72
Ostende|BE|51.23|2.92|252|72
La Estrella|CO|6.16|-75.64|75|72
Limón|CR|10.00|-83.08|85|72
Lomas del Mirador|AR|-34.67|-58.53|54|71
Salamá|GT|15.11|-90.32|100|71
Biankouma|CI|7.73|-7.62|0|71
Lisburn|GB|54.52|-6.03|270|71
Mamoudzou|YT|-12.78|45.23|312|71
Le Bardo|TN|36.81|10.14|48|71
Villa Tunari|BO|-16.97|-65.42|109|71
Jampur|PK|29.38|70.35|188|71
Torremolinos|ES|36.62|-4.50|272|71
Richmond|ZA|-29.87|30.27|22|71
Ali Sabieh|DJ|11.16|42.71|17|71
Vaasa|FI|63.10|21.62|261|71
Placetas|CU|22.32|-79.66|104|71
Dakoro|NE|14.51|6.76|42|71
Cremona|IT|45.13|10.02|283|71
Gibara|CU|21.11|-76.13|104|71
Bajmut|UA|48.59|38.00|288|71
Sihanoukville|KH|10.63|103.50|202|71
Montecristi|EC|-1.05|-80.67|101|71
Quartu Sant'Elena|IT|39.24|9.18|283|71
Matzikama|ZA|-31.25|18.50|22|71
L'Aquila|IT|42.35|13.39|283|71
Cergy|FR|49.05|2.04|279|71
Phitsanulok|TH|16.82|100.26|168|71
Corozal|CO|9.32|-75.29|75|71
Gwadar|PK|25.13|62.32|188|71
Partido de Chivilcoy|AR|-34.90|-60.03|54|71
Arrecife|ES|28.96|-13.55|229|71
Lüdenscheid|DE|51.22|7.63|255|71
Zinjibar|YE|13.13|45.38|158|71
Zadar|HR|44.11|15.23|301|71
Izmaíl|UA|45.34|28.83|288|71
Ostrów Wielkopolski|PL|51.65|17.81|300|71
Blagoevgrad|BG|42.02|23.10|290|71
Cañuelas|AR|-35.03|-58.73|54|71
Partido de Cañuelas|AR|-35.05|-58.77|54|71
Maïjirgui|NE|13.74|8.13|42|71
Chiang Rai|TH|19.91|99.83|168|71
Shujabad|PK|29.88|71.30|188|71
Cabudare|VE|10.03|-69.26|79|71
Zenica|BA|44.20|17.90|286|71
Bundaberg|AU|-24.85|152.35|238|71
Rishikesh|IN|30.10|78.30|190|70
Inxuba Yethemba|ZA|-32.18|25.62|22|70
Mateare|NI|12.24|-86.43|114|70
Mindelo|CV|16.89|-24.99|230|70
Víborg|RU|60.71|28.75|277|70
Altamura|IT|40.82|16.55|283|70
Baýramaly|TM|37.62|62.15|163|70
Granby|CA|45.40|-72.73|154|70
Santa María Cahabón|GT|15.61|-89.81|100|70
Sinope|TR|42.03|35.15|263|70
Sadah|YE|16.94|43.76|158|70
Dimbokro|CI|6.65|-4.71|0|70
Cahama|AO|-16.28|14.32|31|70
Castelldefels|ES|41.28|1.98|272|70
Launceston|AU|-41.44|147.14|240|70
Oliveira de Azeméis|PT|40.83|-8.48|268|70
Lubin|PL|51.40|16.20|300|70
Sanlúcar de Barrameda|ES|36.78|-6.35|272|70
Kristiansand|NO|58.15|8.00|278|68
Novi Pazar|RS|43.15|20.52|249|67
Santo Tomé|ST|0.34|6.73|46|65
Fredrikstad|NO|59.22|10.93|278|64
Tarawa Sur|KI|1.33|172.97|336|63
Vrindavan|IN|27.58|77.70|190|63
Cayena|GF|4.94|-52.34|80|63
Gamle Oslo|NO|59.91|10.78|278|62
Talagante|CL|-33.67|-70.93|142|60
Sandnes|NO|58.85|5.73|278|59
Nicosia|CY|35.17|33.37|198|57
Ayodhya|IN|26.80|82.20|190|56
Villarrica|CL|-39.28|-72.23|142|55
Ålesund|NO|62.47|6.15|278|52
La Calera|CL|-32.78|-71.22|142|51
Bandar Seri Begawan|BN|4.92|114.92|172|50
Port Vila|VU|-17.73|168.32|318|49
Puerto España|TT|10.67|-61.52|135|49
Penco|CL|-36.74|-72.99|142|47
Castro|CL|-42.48|-73.76|142|47
Rameswaram|IN|9.28|79.30|190|45
San Vicente de Tagua Tagua|CL|-34.44|-71.08|142|44
Ramala|PS|31.90|35.20|181|44
Bodø|NO|67.28|14.38|278|44
Lota|CL|-37.09|-73.16|142|43
San Clemente|CL|-35.55|-71.48|142|43
Machalí|CL|-34.18|-70.65|142|43
Tomé|CL|-36.62|-72.96|142|42
Bijeljina|BA|44.76|19.22|286|42
Concón|CL|-32.92|-71.52|142|42
Cauquenes|CL|-35.97|-72.28|142|40
La Unión|CL|-40.30|-73.08|142|39
Parral|CL|-36.15|-71.83|142|39
Dwarka|IN|22.24|68.97|190|39
Mónaco|MC|43.73|7.42|276|39
Apia|WS|-13.83|-171.83|314|38
Isla de Maipo|CL|-33.75|-70.90|142|36
Graneros|CL|-34.06|-70.73|142|36
Saint Helier|JE|49.19|-2.11|264|36
Victoria|CL|-38.22|-72.33|142|35
Cañete|CL|-37.80|-73.38|142|35
Curacaví|CL|-33.40|-71.15|142|34
Gibraltar|GI|36.14|-5.35|259|34
Saint George|GD|12.05|-61.75|98|34
Chimbarongo|CL|-34.71|-71.04|142|33
San Carlos|CL|-36.42|-71.97|142|33
Curanilahue|CL|-37.47|-73.35|142|32
Quintero|CL|-32.78|-71.53|142|32
Nueva Imperial|CL|-38.73|-72.95|142|32
Vilcún|CL|-39.12|-72.38|142|32
Samjiyon|KP|41.80|128.32|204|31
Banjul|GM|13.45|-16.58|7|31
Monte Patria|CL|-30.68|-70.93|142|30
Futura capital de Egipto|EG|30.03|31.76|12|30
Majuro|MH|7.09|171.38|324|30
Salamanca|CL|-31.77|-70.97|142|29
Pucón|CL|-39.27|-71.97|142|29
Oranjestad|AW|12.52|-70.04|66|29
Longaví|CL|-35.97|-71.68|142|28
George Town|KY|19.30|-81.38|81|28
Mulchén|CL|-37.72|-72.23|142|28
Chillán Viejo|CL|-36.62|-72.13|142|27
Douglas|IM|54.15|-4.48|262|27
Papeete|PF|-17.54|-149.57|335|27
Carahue|CL|-38.70|-73.17|142|26
Victoria|SC|-4.62|55.45|309|25
Las Cabras|CL|-34.30|-71.32|142|25
Freire|CL|-38.95|-72.63|142|25
Kingstown|VC|13.16|-61.23|150|25
Hualqui|CL|-36.98|-72.94|142|24
Andorra la Vieja|AD|42.51|1.52|246|24
Coihueco|CL|-36.62|-71.83|142|24
Collipulli|CL|-37.95|-72.43|142|23
Nukualofa|TO|-21.13|-175.20|337|23
Cartagena|CL|-33.55|-71.60|142|23
Aysén|CL|-45.40|-72.70|86|22
Nogales|CL|-32.72|-71.23|142|22
La Cruz|CL|-32.82|-71.23|142|22
Casablanca|CL|-33.32|-71.42|142|22
Natales|CL|-51.73|-72.52|137|21
Loncoche|CL|-39.37|-72.63|142|21
Saint John|AG|17.12|-61.84|52|21
Los Vilos|CL|-31.90|-71.52|142|21
Coltauco|CL|-34.30|-71.10|142|21
Mariquina|CL|-39.54|-72.96|142|21
Purranque|CL|-40.92|-73.17|142|21
Colbún|CL|-35.70|-71.42|142|21
Belmopán|BZ|17.25|-88.77|73|21
Bulnes|CL|-36.74|-72.30|142|21
Castries|LC|14.01|-60.99|148|20
Pichidegua|CL|-34.35|-71.30|142|20
Los Álamos|CL|-37.62|-73.47|142|19
Cabildo|CL|-32.43|-71.07|142|19
Cunco|CL|-38.92|-72.03|142|19
Doñihue|CL|-34.23|-70.97|142|19
Nuuk|GL|64.17|-51.73|129|18
Hijuelas|CL|-32.80|-71.17|142|18
Dzaoudzi|YT|-12.79|45.27|312|18
Arauco|CL|-37.25|-73.32|142|18
Roseau|DM|15.30|-61.38|93|17
Curacautín|CL|-38.43|-71.88|142|17
Caldera|CL|-27.07|-70.82|142|16
Los Muermos|CL|-41.40|-73.48|142|16
Coelemu|CL|-36.49|-72.70|142|16
Futrono|CL|-40.13|-72.40|142|16
Romeral|CL|-34.97|-71.13|142|15
Chépica|CL|-34.73|-71.28|142|15
Tiltil|CL|-33.08|-70.93|142|15
Charlotte Amalie|VI|18.35|-64.95|149|14
Peumo|CL|-34.40|-71.17|142|14
Mejillones|CL|-23.10|-70.45|142|14
Tórshavn|FO|62.01|-6.77|231|14
Tierra Amarilla|CL|-27.47|-70.27|142|14
Diego de Almagro|CL|-26.37|-70.05|142|14
Santa Bárbara|CL|-37.67|-72.02|142|14
Dalcahue|CL|-42.38|-73.65|142|14
San José de Maipo|CL|-33.63|-70.37|142|13
Calle Larga|CL|-32.85|-70.63|142|13
Combarbalá|CL|-31.17|-71.05|142|13
El Tabo|CL|-33.45|-71.67|142|13
Santa Juana|CL|-37.17|-72.93|142|13
Basseterre|KN|17.30|-62.73|147|13
Purén|CL|-38.02|-73.08|142|13
Road Town|VG|18.43|-64.62|155|13
Codegua|CL|-34.03|-70.67|142|12
San Nicolás|CL|-36.50|-72.22|142|12
Taltal|CL|-25.43|-70.47|142|12
El Carmen|CL|-36.90|-72.03|142|12
Galvarino|CL|-38.40|-72.78|142|12
Mariehamn|AX|60.10|19.94|274|12
Palmilla|CL|-34.60|-71.37|142|12
Cholchol|CL|-38.60|-72.85|142|12
El Quisco|CL|-33.40|-71.70|142|11
Andacollo|CL|-30.22|-71.08|142|11
Punitaqui|CL|-30.90|-71.27|142|11
Pinto|CL|-36.70|-71.90|142|11
María Pinto|CL|-33.53|-71.13|142|10
Lonquimay|CL|-38.43|-71.23|142|10
Rinconada|CL|-32.83|-70.70|142|10
Lago Ranco|CL|-40.32|-72.50|142|10
San Pedro|CL|-33.90|-71.47|142|10
Hualañé|CL|-34.98|-71.80|142|10
Basse-Terre|GP|16.00|-61.73|99|9
Pica|CL|-20.50|-69.33|142|9
Gustavia|BL|17.90|-62.85|145|9
Puerto Octay|CL|-40.97|-72.90|142|9
Huasco|CL|-28.45|-71.22|142|9
Quinchao|CL|-42.53|-73.42|142|8
Tarata|CL|-17.47|-70.03|142|8
Curarrehue|CL|-39.35|-71.58|142|7
Zapallar|CL|-32.59|-71.34|142|7
Pelluhue|CL|-35.81|-72.58|142|7
Porvenir|CL|-53.30|-70.37|137|7
María Elena|CL|-22.35|-69.67|142|6
Papudo|CL|-32.52|-71.45|142|6
Palikir|FM|6.92|158.19|332|6
Freirina|CL|-28.50|-71.07|142|6
Funafuti|TV|-8.50|179.12|320|6
Marigot|MF|18.07|-63.08|116|6
Vaduz|LI|47.14|9.52|295|6
Contulmo|CL|-38.00|-73.23|142|6
Alto del Carmen|CL|-28.93|-70.46|142|5
San Pedro|PM|46.78|-56.18|122|5
La Valeta|MT|35.90|14.51|273|5
Chaitén|CL|-42.92|-72.71|142|5
Avarua|CK|-21.21|-159.77|334|5
Alhué|CL|-34.03|-71.10|142|4
San Fabián|CL|-36.55|-71.55|142|4
Diego García|IO|-7.31|72.41|304|4
Cockburn Town|TC|21.46|-71.14|97|4
Longotoma|CL|-32.38|-71.36|142|4
San Marino|SM|43.93|12.45|285|4
Cochamó|CL|-41.50|-72.32|142|4
Hamilton|BM|32.30|-64.78|228|4
Pago Pago|AS|-14.28|-170.70|329|4
Huara|CL|-19.97|-69.77|142|4
Corral|CL|-39.89|-73.43|142|3
Negreiros|CL|-19.86|-69.85|142|3
Pumanque|CL|-34.60|-71.67|142|3
San Rosendo|CL|-37.27|-72.72|142|3
Auquinco|CL|-34.77|-71.20|142|3
Puerto Argentino|FK|-51.69|-57.85|236|3
El Algarrobito|CL|-29.94|-71.15|142|2
Ciudad de la Paz|GQ|1.59|10.82|34|2
Colchane|CL|-19.28|-68.64|142|2
Flying Fish Cove|CX|-10.42|105.68|305|2
Aguas Blancas|CL|-23.69|-70.41|142|1
Philipsburg|SX|18.02|-63.04|112|1
Camiña|CL|-19.30|-69.42|142|1
Primavera|CL|-52.72|-69.25|137|1
Mata-Utu|WF|-13.28|-176.17|338|1
El Valle|AI|18.22|-63.05|51|1
Mayapur|IN|23.42|88.39|190|1
Ciudad del Vaticano|VA|41.90|12.45|296|1
Agaña|GU|13.48|144.75|322|1
Juan Fernández|CL|-33.62|-78.87|142|1
Yaren|NR|-0.55|166.92|325|1
Jamestown|SH|-15.93|-5.72|235|1
Alofi|NU|-19.06|-169.92|326|1
Puqueldón|CL|-42.60|-73.68|142|1
Brades|MS|16.79|-62.21|126|1
West Island|CC|-12.19|96.83|306|1
Adamstown|PN|-25.07|-130.10|331|1
King Edward Point|GS|-54.28|-36.49|234|1
Haridwar|IN|29.97|78.17|190|1
Kurukshetra|IN|29.97|76.85|190|1
Mathura|IN|27.49|77.67|190|1
Al-Hasa|SA|25.43|49.62|208|1
Khafji|SA|28.42|48.50|208|1
Algarrobo|CL|-33.37|-71.67|142|1
Alto Biobío|CL|-38.05|-71.32|142|1
Ancud|CL|-42.02|-73.80|142|1
Angol|CL|-37.77|-72.80|142|1
Antofagasta|CL|-24.27|-69.41|142|1
Antuco|CL|-37.33|-71.68|142|1
Antártica|CL|-75.00|-71.50|137|1
Cabo de Hornos|CL|-54.93|-67.62|137|1
Cabrero|CL|-37.03|-72.40|142|1
Calama|CL|-22.16|-68.63|142|1
Calbuco|CL|-41.72|-73.20|142|1
Calera de Tango|CL|-33.65|-70.82|142|1
Camarones|CL|-19.02|-69.87|142|1
Canela|CL|-31.40|-71.45|142|1
Catemu|CL|-32.63|-71.03|142|1
Chanco|CL|-35.73|-72.53|142|1
Chañaral|CL|-26.37|-70.34|142|1
Chile Chico|CL|-46.77|-72.58|86|1
Chonchi|CL|-42.68|-73.93|142|1
Cisnes|CL|-44.75|-72.70|86|1
Cobquecura|CL|-36.13|-72.78|142|1
Cochrane|CL|-47.36|-72.74|86|1
Coinco|CL|-34.27|-70.97|142|1
Conchalí|CL|-33.35|-70.62|142|1
Constitución|CL|-35.33|-72.42|142|1
Copiapó|CL|-27.32|-69.83|142|1
Coyhaique|CL|-45.55|-71.99|86|1
Curaco de Vélez|CL|-42.43|-73.58|142|1
Curepto|CL|-35.08|-72.02|142|1
El Bosque|CL|-33.57|-70.67|142|1
El Monte|CL|-33.68|-71.02|142|1
Empedrado|CL|-35.60|-72.28|142|1
Ercilla|CL|-38.05|-72.38|142|1
Florida|CL|-36.82|-72.67|142|1
Fresia|CL|-41.15|-73.61|142|1
Frutillar|CL|-41.09|-73.10|142|1
Futaleufú|CL|-43.18|-72.01|142|1
General Lagos|CL|-17.57|-69.50|142|1
Gorbea|CL|-39.10|-72.68|142|1
Guaitecas|CL|-43.88|-73.73|86|1
Hualaihué|CL|-42.02|-72.68|142|1
Illapel|CL|-31.55|-70.97|142|1
Independencia|CL|-33.41|-70.66|142|1
Iquique|CL|-20.94|-70.04|142|1
Isla de Pascua|CL|-27.08|-109.38|317|1
La Cisterna|CL|-33.53|-70.66|142|1
La Estrella|CL|-34.20|-71.67|142|1
La Higuera|CL|-29.50|-71.27|142|1
La Ligua|CL|-32.35|-71.27|142|1
Lago Verde|CL|-44.24|-71.85|86|1
Laguna Blanca|CL|-52.25|-71.92|137|1
Laja|CL|-37.27|-72.70|142|1
Lanco|CL|-39.51|-72.62|142|1
Lautaro|CL|-38.53|-72.44|142|1
Lebu|CL|-37.68|-73.59|142|1
Licantén|CL|-34.98|-72.00|142|1
Limache|CL|-32.98|-71.28|142|1
Litueche|CL|-34.12|-71.73|142|1
Llanquihue|CL|-41.25|-73.02|142|1
Llay-Llay|CL|-32.85|-70.97|142|1
Lolol|CL|-34.73|-71.64|142|1
Los Andes|CL|-32.95|-70.24|142|1
Los Lagos|CL|-39.85|-72.83|142|1
Los Sauces|CL|-37.97|-72.83|142|1
Lumaco|CL|-38.15|-72.92|142|1
Macul|CL|-33.49|-70.60|142|1
Malloa|CL|-34.45|-70.95|142|1
Marchigüe|CL|-34.40|-71.63|142|1
Maule|CL|-35.53|-71.70|142|1
Maullín|CL|-41.62|-73.60|142|1
Melipeuco|CL|-38.85|-71.70|142|1
Molina|CL|-35.11|-71.31|142|1
Mostazal|CL|-33.98|-70.70|142|1
Máfil|CL|-39.65|-72.95|142|1
Nacimiento|CL|-37.50|-72.67|142|1
Nancagua|CL|-34.67|-71.22|142|1
Navidad|CL|-33.93|-71.83|142|1
Negrete|CL|-37.58|-72.52|142|1
Ninhue|CL|-36.40|-72.40|142|1
O'Higgins|CL|-48.47|-72.57|86|1
Olivar|CL|-34.21|-70.82|142|1
Olmué|CL|-33.00|-71.20|142|1
Padre Hurtado|CL|-33.57|-70.83|142|1
Paihuano|CL|-30.03|-70.52|142|1
Paillaco|CL|-40.07|-72.87|142|1
Paine|CL|-33.82|-70.75|142|1
Palca|CL|-17.78|-69.96|142|1
Palena|CL|-43.68|-71.98|142|1
Panguipulli|CL|-39.71|-72.03|142|1
Panquehue|CL|-32.80|-70.83|142|1
Paredones|CL|-34.65|-71.90|142|1
Pedro Aguirre Cerda|CL|-33.49|-70.68|142|1
Pelarco|CL|-35.38|-71.45|142|1
Pemuco|CL|-36.97|-72.10|142|1
Pencahue|CL|-35.40|-71.82|142|1
Peralillo|CL|-34.48|-71.48|142|1
Perquenco|CL|-38.42|-72.38|142|1
Petorca|CL|-32.25|-70.93|142|1
Peñalolén|CL|-33.48|-70.53|142|1
Pichilemu|CL|-34.38|-71.91|142|1
Pirque|CL|-33.64|-70.57|142|1
Pitrufquén|CL|-38.98|-72.65|142|1
Placilla|CL|-34.63|-71.12|142|1
Portezuelo|CL|-36.55|-72.47|142|1
Pozo Almonte|CL|-20.77|-69.50|142|1
Puchuncaví|CL|-32.72|-71.41|142|1
Pudahuel|CL|-33.43|-70.72|142|1
Puerto Varas|CL|-41.19|-72.39|142|1
Putaendo|CL|-32.63|-70.73|142|1
Putre|CL|-18.43|-69.31|142|1
Puyehue|CL|-40.67|-72.62|142|1
Queilén|CL|-42.89|-73.47|142|1
Quellón|CL|-43.10|-73.60|142|1
Quemchi|CL|-42.13|-73.52|142|1
Quilaco|CL|-37.68|-72.01|142|1
Quilicura|CL|-33.37|-70.75|142|1
Quilleco|CL|-37.47|-71.97|142|1
Quillón|CL|-36.73|-72.47|142|1
Quinta de Tilcoco|CL|-34.35|-70.96|142|1
Quirihue|CL|-36.28|-72.54|142|1
Rauco|CL|-34.93|-71.32|142|1
Recoleta|CL|-33.42|-70.65|142|1
Renaico|CL|-37.72|-72.58|142|1
Renca|CL|-33.40|-70.73|142|1
Rengo|CL|-34.41|-70.86|142|1
Requínoa|CL|-34.28|-70.83|142|1
Retiro|CL|-36.05|-71.77|142|1
Ránquil|CL|-36.65|-72.55|142|1
Río Bueno|CL|-40.50|-72.54|142|1
Río Claro|CL|-35.28|-71.27|142|1
Río Hurtado|CL|-30.27|-70.70|142|1
Río Ibáñez|CL|-46.30|-71.93|86|1
Río Negro|CL|-40.80|-73.22|142|1
Río Verde|CL|-52.65|-71.48|137|1
Saavedra|CL|-38.78|-73.40|142|1
Sagrada Familia|CL|-35.00|-71.38|142|1
Sama|CL|-17.91|-70.50|142|1
San Esteban|CL|-32.80|-70.58|142|1
San Felipe|CL|-32.74|-70.75|142|1
San Fernando|CL|-34.74|-70.60|142|1
San Gregorio|CL|-52.32|-69.68|137|1
San Ignacio|CL|-36.80|-72.03|142|1
San Javier|CL|-35.63|-71.93|142|1
San Juan de la Costa|CL|-40.52|-73.40|142|1
San Pablo|CL|-40.40|-73.02|142|1
San Pedro de Atacama|CL|-22.92|-68.20|142|1
San Rafael|CL|-35.32|-71.53|142|1
San Ramón|CL|-33.54|-70.64|142|1
Santa Cruz|CL|-34.63|-71.37|142|1
Santa María|CL|-32.75|-70.67|142|1
Sierra Gorda|CL|-22.88|-69.32|142|1
Tacna|CL|-18.06|-70.25|142|1
Teno|CL|-34.87|-71.18|142|1
Teodoro Schmidt|CL|-38.98|-73.11|142|1
Timaukel|CL|-53.67|-69.90|137|1
Tirúa|CL|-38.33|-73.50|142|1
Tocopilla|CL|-22.00|-70.01|142|1
Toltén|CL|-39.18|-73.17|142|1
Torres del Paine|CL|-51.27|-72.35|137|1
Tortel|CL|-47.83|-73.57|86|1
Traiguén|CL|-38.25|-72.68|142|1
Treguaco|CL|-36.43|-72.67|142|1
Tucapel|CL|-37.28|-71.95|142|1
Vallenar|CL|-28.59|-70.60|142|1
Vichuquén|CL|-34.88|-72.00|142|1
Vicuña|CL|-30.02|-70.70|142|1
Villa Alegre|CL|-35.67|-71.75|142|1
Yerbas Buenas|CL|-35.75|-71.58|142|1
Yumbel|CL|-37.13|-72.53|142|1
Yungay|CL|-37.12|-72.02|142|1
Ñiquén|CL|-36.30|-71.90|142|1
Ñuñoa|CL|-33.47|-70.60|142|1
Kayes|ML|14.45|-11.44|5|1
ciudad de Huelva|ES|37.27|-6.94|272|1
Parque San Martín|AR|-34.68|-58.73|54|1
Tartus|SY|34.88|35.88|175|1
Puerto Ayacucho|VE|5.66|-67.63|79|1
Guédiawaye|SN|14.77|-17.39|15|1
Sabha|LY|27.03|14.43|47|1
Plymouth|MS|16.71|-62.22|126|1
Kingston|NF|-29.05|167.97|327|1
Ngerulmud|PW|7.50|134.62|330|1
Port-aux-Français|TF|-49.35|70.22|308|1
Saint Peter Port|GG|49.46|-2.55|260|1`};
