<script>
	import HomeIcon from '#lib/components/HomeIcon.svelte';
	import ImageModal from '#lib/components/ImageModal.svelte';
	import Spacer from '#lib/components/Spacer.svelte';
	import '#lib/styling/app.scss';

	let title = '2025 Spain (Santander to Valencia and beyond)';
	let imageModal = $state();

	import sp001 from '#lib/images/2025Spain/05/2025-05-04-034650.jpg?enhanced';
	import sp002 from '#lib/images/2025Spain/05/2025-05-04-070329.jpg?enhanced';
	import sp003 from '#lib/images/2025Spain/05/2025-05-04-070415.jpg?enhanced';
	import sp004 from '#lib/images/2025Spain/05/2025-05-04-070549.jpg?enhanced';
	import sp005 from '#lib/images/2025Spain/05/2025-05-04-070557.jpg?enhanced';
	import sp006 from '#lib/images/2025Spain/05/2025-05-04-073257.jpg?enhanced';
	import sp007 from '#lib/images/2025Spain/05/2025-05-04-073323.jpg?enhanced';
	import sp008 from '#lib/images/2025Spain/05/2025-05-04-073343.jpg?enhanced';
	import sp009 from '#lib/images/2025Spain/05/2025-05-04-081009.jpg?enhanced';
	import sp010 from '#lib/images/2025Spain/05/2025-05-04-081122.jpg?enhanced';
	import sp011 from '#lib/images/2025Spain/05/2025-05-04-082023.jpg?enhanced';
	import sp012 from '#lib/images/2025Spain/05/2025-05-04-082035.jpg?enhanced';
	import sp013 from '#lib/images/2025Spain/05/2025-05-04-083248.jpg?enhanced';
	import sp014 from '#lib/images/2025Spain/05/2025-05-04-093653.jpg?enhanced';
	import sp015 from '#lib/images/2025Spain/05/2025-05-08-142731.jpg?enhanced';
	import sp016 from '#lib/images/2025Spain/05/2025-05-12-111707.jpg?enhanced';
	import sp017 from '#lib/images/2025Spain/05/2025-05-13-135452.jpg?enhanced';
	import sp018 from '#lib/images/2025Spain/05/2025-05-16-120752.jpg?enhanced';
	import sp019 from '#lib/images/2025Spain/05/2025-05-16-124725.jpg?enhanced';
	import sp020 from '#lib/images/2025Spain/05/2025-05-17-132158.jpg?enhanced';
	import sp021 from '#lib/images/2025Spain/05/2025-05-17-135251.jpg?enhanced';
	import sp022 from '#lib/images/2025Spain/05/2025-05-18-104541.jpg?enhanced';
	import sp023 from '#lib/images/2025Spain/05/2025-05-18-105044.jpg?enhanced';
	import sp024 from '#lib/images/2025Spain/05/2025-05-18-110707.jpg?enhanced';
	import sp025 from '#lib/images/2025Spain/05/2025-05-18-111237.jpg?enhanced';
	import sp026 from '#lib/images/2025Spain/05/2025-05-18-143321.jpg?enhanced';
	import sp027 from '#lib/images/2025Spain/05/2025-05-18-153301.jpg?enhanced';
	import sp028 from '#lib/images/2025Spain/05/2025-05-18-160000.jpg?enhanced';
	import sp029 from '#lib/images/2025Spain/05/2025-05-19-164205.jpg?enhanced';
	import sp030 from '#lib/images/2025Spain/05/2025-05-21-132333.jpg?enhanced';
	import sp031 from '#lib/images/2025Spain/05/2025-05-21-133911.jpg?enhanced';
	import sp032 from '#lib/images/2025Spain/05/2025-05-21-144053.jpg?enhanced';
	import sp033 from '#lib/images/2025Spain/05/2025-05-21-165343.jpg?enhanced';
	import sp034 from '#lib/images/2025Spain/05/2025-05-22-121133.jpg?enhanced';
	import sp035 from '#lib/images/2025Spain/05/2025-05-22-121356.jpg?enhanced';
	import sp036 from '#lib/images/2025Spain/05/2025-05-24-142824.jpg?enhanced';
	import sp037 from '#lib/images/2025Spain/05/2025-05-24-143023.jpg?enhanced';
	import sp038 from '#lib/images/2025Spain/05/2025-05-24-143113.jpg?enhanced';
	import sp039 from '#lib/images/2025Spain/05/2025-05-25-113706.jpg?enhanced';
	import sp040 from '#lib/images/2025Spain/05/2025-05-25-134022.jpg?enhanced';
	import sp041 from '#lib/images/2025Spain/05/2025-05-25-160016.jpg?enhanced';
	import sp042 from '#lib/images/2025Spain/05/2025-05-26-181310.jpg?enhanced';
	import sp043 from '#lib/images/2025Spain/05/2025-05-28-125803.jpg?enhanced';
	import sp044 from '#lib/images/2025Spain/05/2025-05-28-125821.jpg?enhanced';
	import sp045 from '#lib/images/2025Spain/05/2025-05-30-151148.jpg?enhanced';
	import sp046 from '#lib/images/2025Spain/05/2025-05-30-171330.jpg?enhanced';
	import sp047 from '#lib/images/2025Spain/05/2025-05-31-130325.jpg?enhanced';
	import sp048 from '#lib/images/2025Spain/05/2025-05-31-151018.jpg?enhanced';
	import sp049 from '#lib/images/2025Spain/05/2025-05-31-151043.jpg?enhanced';
	import sp050 from '#lib/images/2025Spain/06/2025-06-02-132935.jpg?enhanced';
	import sp051 from '#lib/images/2025Spain/06/2025-06-02-133829.jpg?enhanced';
	import sp052 from '#lib/images/2025Spain/06/2025-06-02-141542.jpg?enhanced';
	import sp053 from '#lib/images/2025Spain/06/2025-06-02-145443.jpg?enhanced';
	import sp054 from '#lib/images/2025Spain/06/2025-06-03-122025.jpg?enhanced';
	import sp055 from '#lib/images/2025Spain/06/2025-06-03-123140.jpg?enhanced';
	import sp056 from '#lib/images/2025Spain/06/2025-06-03-130219.jpg?enhanced';
	import sp057 from '#lib/images/2025Spain/06/2025-06-03-131354.jpg?enhanced';
	import sp058 from '#lib/images/2025Spain/06/2025-06-03-165203.jpg?enhanced';
	import sp059 from '#lib/images/2025Spain/06/2025-06-03-165645.jpg?enhanced';
	import sp060 from '#lib/images/2025Spain/06/2025-06-03-171222.jpg?enhanced';
	import sp061 from '#lib/images/2025Spain/06/2025-06-04-141848.jpg?enhanced';
	import sp062 from '#lib/images/2025Spain/06/2025-06-04-141921.jpg?enhanced';
	import sp063 from '#lib/images/2025Spain/06/2025-06-04-143203.jpg?enhanced';
	import sp064 from '#lib/images/2025Spain/06/2025-06-04-143224.jpg?enhanced';
	import sp065 from '#lib/images/2025Spain/06/2025-06-04-143609.jpg?enhanced';
	import sp066 from '#lib/images/2025Spain/06/2025-06-04-161823.jpg?enhanced';
	import sp067 from '#lib/images/2025Spain/06/2025-06-04-162354.jpg?enhanced';
	import sp068 from '#lib/images/2025Spain/06/2025-06-04-163332.jpg?enhanced';
	import sp069 from '#lib/images/2025Spain/06/2025-06-04-174630.jpg?enhanced';
	import sp070 from '#lib/images/2025Spain/06/2025-06-04-180028.jpg?enhanced';
	import sp071 from '#lib/images/2025Spain/06/2025-06-05-112555.jpg?enhanced';
	import sp072 from '#lib/images/2025Spain/06/2025-06-05-121704.jpg?enhanced';
	import sp073 from '#lib/images/2025Spain/06/2025-06-05-142207.jpg?enhanced';
	import sp074 from '#lib/images/2025Spain/06/2025-06-05-145745.jpg?enhanced';
	import sp075 from '#lib/images/2025Spain/06/2025-06-06-110945.jpg?enhanced';
	import sp076 from '#lib/images/2025Spain/06/2025-06-06-120703.jpg?enhanced';
	import sp077 from '#lib/images/2025Spain/06/2025-06-06-130613.jpg?enhanced';
	import sp078 from '#lib/images/2025Spain/06/2025-06-06-154916.jpg?enhanced';
	import sp079 from '#lib/images/2025Spain/06/2025-06-06-171442.jpg?enhanced';
	import sp080 from '#lib/images/2025Spain/06/2025-06-07-175816.jpg?enhanced';
	import sp081 from '#lib/images/2025Spain/06/2025-06-07-180130.jpg?enhanced';
	import sp082 from '#lib/images/2025Spain/06/2025-06-07-180323.jpg?enhanced';
	import sp083 from '#lib/images/2025Spain/06/2025-06-07-180353.jpg?enhanced';
	import sp084 from '#lib/images/2025Spain/06/2025-06-07-181418.jpg?enhanced';
	import sp085 from '#lib/images/2025Spain/06/2025-06-07-184906.jpg?enhanced';
	import sp086 from '#lib/images/2025Spain/06/2025-06-07-185612.jpg?enhanced';
	import sp087 from '#lib/images/2025Spain/06/2025-06-07-195357.jpg?enhanced';
	import sp088 from '#lib/images/2025Spain/06/2025-06-08-144843.jpg?enhanced';
	import sp089 from '#lib/images/2025Spain/06/2025-06-08-150201.jpg?enhanced';
	import sp090 from '#lib/images/2025Spain/06/2025-06-08-150337.jpg?enhanced';
	import sp091 from '#lib/images/2025Spain/06/2025-06-08-155406.jpg?enhanced';
	import sp092 from '#lib/images/2025Spain/06/2025-06-08-162753.jpg?enhanced';
	import sp093 from '#lib/images/2025Spain/06/2025-06-10-105202.jpg?enhanced';
	import sp094 from '#lib/images/2025Spain/06/2025-06-10-131441.jpg?enhanced';
	import sp095 from '#lib/images/2025Spain/06/2025-06-10-131750.jpg?enhanced';
	import sp096 from '#lib/images/2025Spain/06/2025-06-10-134903.jpg?enhanced';
	import sp097 from '#lib/images/2025Spain/06/2025-06-10-143114.jpg?enhanced';
	import sp098 from '#lib/images/2025Spain/06/2025-06-10-153112.jpg?enhanced';
	import sp099 from '#lib/images/2025Spain/06/2025-06-10-170652.jpg?enhanced';
	import sp100 from '#lib/images/2025Spain/06/2025-06-10-171027.jpg?enhanced';
	import sp101 from '#lib/images/2025Spain/06/2025-06-10-173918.jpg?enhanced';
	import sp102 from '#lib/images/2025Spain/06/2025-06-11-110620.jpg?enhanced';
	import sp103 from '#lib/images/2025Spain/06/2025-06-11-114340.jpg?enhanced';
	import sp104 from '#lib/images/2025Spain/06/2025-06-11-142403.jpg?enhanced';
	import sp105 from '#lib/images/2025Spain/06/2025-06-11-155506.jpg?enhanced';
	import sp106 from '#lib/images/2025Spain/06/2025-06-11-172024.jpg?enhanced';
	import sp107 from '#lib/images/2025Spain/06/2025-06-12-160951.jpg?enhanced';
	import sp108 from '#lib/images/2025Spain/06/2025-06-12-161104.jpg?enhanced';
	import sp109 from '#lib/images/2025Spain/06/2025-06-12-161538.jpg?enhanced';
	import sp110 from '#lib/images/2025Spain/06/2025-06-12-171611.jpg?enhanced';
	import sp111 from '#lib/images/2025Spain/06/2025-06-12-181113.jpg?enhanced';
	import sp112 from '#lib/images/2025Spain/06/2025-06-12-181506.jpg?enhanced';
	import sp113 from '#lib/images/2025Spain/06/2025-06-14-121735.jpg?enhanced';
	import sp114 from '#lib/images/2025Spain/06/2025-06-14-142318.jpg?enhanced';
	import sp115 from '#lib/images/2025Spain/06/2025-06-14-143024.jpg?enhanced';
	import sp116 from '#lib/images/2025Spain/06/2025-06-14-143806.jpg?enhanced';
	import sp117 from '#lib/images/2025Spain/06/2025-06-14-152909.jpg?enhanced';
	import sp118 from '#lib/images/2025Spain/06/2025-06-15-134409.jpg?enhanced';
	import sp119 from '#lib/images/2025Spain/06/2025-06-16-113129.jpg?enhanced';
	import sp120 from '#lib/images/2025Spain/06/2025-06-16-135108.jpg?enhanced';
	import sp121 from '#lib/images/2025Spain/06/2025-06-18-145139.jpg?enhanced';
	import sp122 from '#lib/images/2025Spain/06/2025-06-19-155542.jpg?enhanced';
	import sp123 from '#lib/images/2025Spain/06/2025-06-20-120909.jpg?enhanced';
	import sp124 from '#lib/images/2025Spain/06/2025-06-20-122305.jpg?enhanced';
	import sp125 from '#lib/images/2025Spain/06/2025-06-21-101451.jpg?enhanced';
	import sp126 from '#lib/images/2025Spain/06/2025-06-21-150523.jpg?enhanced';
	import sp127 from '#lib/images/2025Spain/06/2025-06-22-133054.jpg?enhanced';
	import sp128 from '#lib/images/2025Spain/06/2025-06-22-133504.jpg?enhanced';
	import sp129 from '#lib/images/2025Spain/06/2025-06-22-143725.jpg?enhanced';
	import sp130 from '#lib/images/2025Spain/06/2025-06-22-144035.jpg?enhanced';
	import sp131 from '#lib/images/2025Spain/06/2025-06-22-144142.jpg?enhanced';
	import sp132 from '#lib/images/2025Spain/06/2025-06-23-104707.jpg?enhanced';
	import sp133 from '#lib/images/2025Spain/06/2025-06-23-104733.jpg?enhanced';
	import sp134 from '#lib/images/2025Spain/06/2025-06-23-111258.jpg?enhanced';
	import sp135 from '#lib/images/2025Spain/06/2025-06-23-111309.jpg?enhanced';
	import sp136 from '#lib/images/2025Spain/06/2025-06-23-112046.jpg?enhanced';
	import sp137 from '#lib/images/2025Spain/06/2025-06-23-112841.jpg?enhanced';
	import sp138 from '#lib/images/2025Spain/06/2025-06-23-112915.jpg?enhanced';
	import sp139 from '#lib/images/2025Spain/06/2025-06-23-113701.jpg?enhanced';
	import sp140 from '#lib/images/2025Spain/06/2025-06-23-114944.jpg?enhanced';
	import sp141 from '#lib/images/2025Spain/06/2025-06-23-120105.jpg?enhanced';
	import sp142 from '#lib/images/2025Spain/06/2025-06-23-121940.jpg?enhanced';
	import sp143 from '#lib/images/2025Spain/06/2025-06-23-124228.jpg?enhanced';
	import sp144 from '#lib/images/2025Spain/06/2025-06-23-144235.jpg?enhanced';
	import sp145 from '#lib/images/2025Spain/06/2025-06-24-110550.jpg?enhanced';
	import sp146 from '#lib/images/2025Spain/06/2025-06-24-111215.jpg?enhanced';
	import sp147 from '#lib/images/2025Spain/06/2025-06-24-112939.jpg?enhanced';
	import sp148 from '#lib/images/2025Spain/06/2025-06-24-113147.jpg?enhanced';
	import sp149 from '#lib/images/2025Spain/06/2025-06-24-115735.jpg?enhanced';
	import sp150 from '#lib/images/2025Spain/06/2025-06-24-131046.jpg?enhanced';
	import sp151 from '#lib/images/2025Spain/06/2025-06-24-131107.jpg?enhanced';
	import sp152 from '#lib/images/2025Spain/06/2025-06-24-143225.jpg?enhanced';
	import sp153 from '#lib/images/2025Spain/06/2025-06-24-145603.jpg?enhanced';
	import sp154 from '#lib/images/2025Spain/06/2025-06-24-154344.jpg?enhanced';
	import sp155 from '#lib/images/2025Spain/06/2025-06-27-204245.jpg?enhanced';
	import sp156 from '#lib/images/2025Spain/06/2025-06-27-205525.jpg?enhanced';
	import sp157 from '#lib/images/2025Spain/06/2025-06-27-205740.jpg?enhanced';
	import sp158 from '#lib/images/2025Spain/06/2025-06-30-153149.jpg?enhanced';
	import sp159 from '#lib/images/2025Spain/06/2025-06-30-185041.jpg?enhanced';
	import sp160 from '#lib/images/2025Spain/06/caracoles.jpg?enhanced';
	import sp161 from '#lib/images/2025Spain/06/laRodaForecast.jpg?enhanced';
	import sp162 from '#lib/images/2025Spain/06/laRodaPlatform.jpg?enhanced';
	import sp163 from '#lib/images/2025Spain/06/laRodaSign.jpg?enhanced';
	import sp164 from '#lib/images/2025Spain/06/madridStation.jpg?enhanced';
	import sp165 from '#lib/images/2025Spain/06/sheep.jpg?enhanced';
	import sp166 from '#lib/images/2025Spain/06/shepherd.jpg?enhanced';
	import sp167 from '#lib/images/2025Spain/06/trainTemp.jpg?enhanced';
	import sp168 from '#lib/images/2025Spain/07/2025-07-02-180230.jpg?enhanced';
	import sp169 from '#lib/images/2025Spain/07/2025-07-02-180833.jpg?enhanced';
	import sp170 from '#lib/images/2025Spain/07/2025-07-02-190721.jpg?enhanced';
	import sp171 from '#lib/images/2025Spain/07/2025-07-02-204209.jpg?enhanced';
	import sp172 from '#lib/images/2025Spain/07/2025-07-04-133845.jpg?enhanced';
	import sp173 from '#lib/images/2025Spain/07/2025-07-04-133920.jpg?enhanced';
	import sp174 from '#lib/images/2025Spain/07/2025-07-04-174852.jpg?enhanced';
	import sp175 from '#lib/images/2025Spain/07/2025-07-04-175122.jpg?enhanced';
	import sp176 from '#lib/images/2025Spain/07/2025-07-04-175208.jpg?enhanced';

	export const imagesArray = [
		{
			image: sp001,
			caption: '',
			filename: '2025-05-04-034650.jpg'
		},
		{
			image: sp002,
			caption: '',
			filename: '2025-05-04-070329.jpg'
		},
		{
			image: sp003,
			caption: '',
			filename: '2025-05-04-070415.jpg'
		},
		{
			image: sp004,
			caption: '',
			filename: '2025-05-04-070549.jpg'
		},
		{
			image: sp005,
			caption: '',
			filename: '2025-05-04-070557.jpg'
		},
		{
			image: sp006,
			caption: '',
			filename: '2025-05-04-073257.jpg'
		},
		{
			image: sp007,
			caption: '',
			filename: '2025-05-04-073323.jpg'
		},
		{
			image: sp008,
			caption: '',
			filename: '2025-05-04-073343.jpg'
		},
		{
			image: sp009,
			caption: '',
			filename: '2025-05-04-081009.jpg'
		},
		{
			image: sp010,
			caption: '',
			filename: '2025-05-04-081122.jpg'
		},
		{
			image: sp011,
			caption: '',
			filename: '2025-05-04-082023.jpg'
		},
		{
			image: sp012,
			caption: '',
			filename: '2025-05-04-082035.jpg'
		},
		{
			image: sp013,
			caption: '',
			filename: '2025-05-04-083248.jpg'
		},
		{
			image: sp014,
			caption: '',
			filename: '2025-05-04-093653.jpg'
		},
		{
			image: sp015,
			caption: '',
			filename: '2025-05-08-142731.jpg'
		},
		{
			image: sp016,
			caption: '',
			filename: '2025-05-12-111707.jpg'
		},
		{
			image: sp017,
			caption: '',
			filename: '2025-05-13-135452.jpg'
		},
		{
			image: sp018,
			caption: '',
			filename: '2025-05-16-120752.jpg'
		},
		{
			image: sp019,
			caption: '',
			filename: '2025-05-16-124725.jpg'
		},
		{
			image: sp020,
			caption: '',
			filename: '2025-05-17-132158.jpg'
		},
		{
			image: sp021,
			caption: '',
			filename: '2025-05-17-135251.jpg'
		},
		{
			image: sp022,
			caption: '',
			filename: '2025-05-18-104541.jpg'
		},
		{
			image: sp023,
			caption: '',
			filename: '2025-05-18-105044.jpg'
		},
		{
			image: sp024,
			caption: '',
			filename: '2025-05-18-110707.jpg'
		},
		{
			image: sp025,
			caption: '',
			filename: '2025-05-18-111237.jpg'
		},
		{
			image: sp026,
			caption: '',
			filename: '2025-05-18-143321.jpg'
		},
		{
			image: sp027,
			caption: '',
			filename: '2025-05-18-153301.jpg'
		},
		{
			image: sp028,
			caption: '',
			filename: '2025-05-18-160000.jpg'
		},
		{
			image: sp029,
			caption: '',
			filename: '2025-05-19-164205.jpg'
		},
		{
			image: sp030,
			caption: '',
			filename: '2025-05-21-132333.jpg'
		},
		{
			image: sp031,
			caption: '',
			filename: '2025-05-21-133911.jpg'
		},
		{
			image: sp032,
			caption: '',
			filename: '2025-05-21-144053.jpg'
		},
		{
			image: sp033,
			caption: '',
			filename: '2025-05-21-165343.jpg'
		},
		{
			image: sp034,
			caption: '',
			filename: '2025-05-22-121133.jpg'
		},
		{
			image: sp035,
			caption: '',
			filename: '2025-05-22-121356.jpg'
		},
		{
			image: sp036,
			caption: '',
			filename: '2025-05-24-142824.jpg'
		},
		{
			image: sp037,
			caption: '',
			filename: '2025-05-24-143023.jpg'
		},
		{
			image: sp038,
			caption: '',
			filename: '2025-05-24-143113.jpg'
		},
		{
			image: sp039,
			caption: '',
			filename: '2025-05-25-113706.jpg'
		},
		{
			image: sp040,
			caption: '',
			filename: '2025-05-25-134022.jpg'
		},
		{
			image: sp041,
			caption: '',
			filename: '2025-05-25-160016.jpg'
		},
		{
			image: sp042,
			caption: '',
			filename: '2025-05-26-181310.jpg'
		},
		{
			image: sp043,
			caption: '',
			filename: '2025-05-28-125803.jpg'
		},
		{
			image: sp044,
			caption: '',
			filename: '2025-05-28-125821.jpg'
		},
		{
			image: sp045,
			caption: '',
			filename: '2025-05-30-151148.jpg'
		},
		{
			image: sp046,
			caption: '',
			filename: '2025-05-30-171330.jpg'
		},
		{
			image: sp047,
			caption: '',
			filename: '2025-05-31-130325.jpg'
		},
		{
			image: sp048,
			caption: '',
			filename: '2025-05-31-151018.jpg'
		},
		{
			image: sp049,
			caption: '',
			filename: '2025-05-31-151043.jpg'
		},
		{
			image: sp050,
			caption: '',
			filename: '2025-06-02-132935.jpg'
		},
		{
			image: sp051,
			caption: '',
			filename: '2025-06-02-133829.jpg'
		},
		{
			image: sp052,
			caption: '',
			filename: '2025-06-02-141542.jpg'
		},
		{
			image: sp053,
			caption: '',
			filename: '2025-06-02-145443.jpg'
		},
		{
			image: sp054,
			caption: '',
			filename: '2025-06-03-122025.jpg'
		},
		{
			image: sp055,
			caption: '',
			filename: '2025-06-03-123140.jpg'
		},
		{
			image: sp056,
			caption: '',
			filename: '2025-06-03-130219.jpg'
		},
		{
			image: sp057,
			caption: '',
			filename: '2025-06-03-131354.jpg'
		},
		{
			image: sp058,
			caption: '',
			filename: '2025-06-03-165203.jpg'
		},
		{
			image: sp059,
			caption: '',
			filename: '2025-06-03-165645.jpg'
		},
		{
			image: sp060,
			caption: '',
			filename: '2025-06-03-171222.jpg'
		},
		{
			image: sp061,
			caption: '',
			filename: '2025-06-04-141848.jpg'
		},
		{
			image: sp062,
			caption: '',
			filename: '2025-06-04-141921.jpg'
		},
		{
			image: sp063,
			caption: '',
			filename: '2025-06-04-143203.jpg'
		},
		{
			image: sp064,
			caption: '',
			filename: '2025-06-04-143224.jpg'
		},
		{
			image: sp065,
			caption: '',
			filename: '2025-06-04-143609.jpg'
		},
		{
			image: sp066,
			caption: '',
			filename: '2025-06-04-161823.jpg'
		},
		{
			image: sp067,
			caption: '',
			filename: '2025-06-04-162354.jpg'
		},
		{
			image: sp068,
			caption: '',
			filename: '2025-06-04-163332.jpg'
		},
		{
			image: sp069,
			caption: '',
			filename: '2025-06-04-174630.jpg'
		},
		{
			image: sp070,
			caption: '',
			filename: '2025-06-04-180028.jpg'
		},
		{
			image: sp071,
			caption: '',
			filename: '2025-06-05-112555.jpg'
		},
		{
			image: sp072,
			caption: '',
			filename: '2025-06-05-121704.jpg'
		},
		{
			image: sp073,
			caption: '',
			filename: '2025-06-05-142207.jpg'
		},
		{
			image: sp074,
			caption: '',
			filename: '2025-06-05-145745.jpg'
		},
		{
			image: sp075,
			caption: '',
			filename: '2025-06-06-110945.jpg'
		},
		{
			image: sp076,
			caption: '',
			filename: '2025-06-06-120703.jpg'
		},
		{
			image: sp077,
			caption: '',
			filename: '2025-06-06-130613.jpg'
		},
		{
			image: sp078,
			caption: '',
			filename: '2025-06-06-154916.jpg'
		},
		{
			image: sp079,
			caption: '',
			filename: '2025-06-06-171442.jpg'
		},
		{
			image: sp080,
			caption: '',
			filename: '2025-06-07-175816.jpg'
		},
		{
			image: sp081,
			caption: '',
			filename: '2025-06-07-180130.jpg'
		},
		{
			image: sp082,
			caption: '',
			filename: '2025-06-07-180323.jpg'
		},
		{
			image: sp083,
			caption: '',
			filename: '2025-06-07-180353.jpg'
		},
		{
			image: sp084,
			caption: '',
			filename: '2025-06-07-181418.jpg'
		},
		{
			image: sp085,
			caption: '',
			filename: '2025-06-07-184906.jpg'
		},
		{
			image: sp086,
			caption: '',
			filename: '2025-06-07-185612.jpg'
		},
		{
			image: sp087,
			caption: '',
			filename: '2025-06-07-195357.jpg'
		},
		{
			image: sp088,
			caption: '',
			filename: '2025-06-08-144843.jpg'
		},
		{
			image: sp089,
			caption: '',
			filename: '2025-06-08-150201.jpg'
		},
		{
			image: sp090,
			caption: '',
			filename: '2025-06-08-150337.jpg'
		},
		{
			image: sp091,
			caption: '',
			filename: '2025-06-08-155406.jpg'
		},
		{
			image: sp092,
			caption: '',
			filename: '2025-06-08-162753.jpg'
		},
		{
			image: sp093,
			caption: '',
			filename: '2025-06-10-105202.jpg'
		},
		{
			image: sp094,
			caption: '',
			filename: '2025-06-10-131441.jpg'
		},
		{
			image: sp095,
			caption: '',
			filename: '2025-06-10-131750.jpg'
		},
		{
			image: sp096,
			caption: '',
			filename: '2025-06-10-134903.jpg'
		},
		{
			image: sp097,
			caption: '',
			filename: '2025-06-10-143114.jpg'
		},
		{
			image: sp098,
			caption: '',
			filename: '2025-06-10-153112.jpg'
		},
		{
			image: sp099,
			caption: '',
			filename: '2025-06-10-170652.jpg'
		},
		{
			image: sp100,
			caption: '',
			filename: '2025-06-10-171027.jpg'
		},
		{
			image: sp101,
			caption: '',
			filename: '2025-06-10-173918.jpg'
		},
		{
			image: sp102,
			caption: '',
			filename: '2025-06-11-110620.jpg'
		},
		{
			image: sp103,
			caption: '',
			filename: '2025-06-11-114340.jpg'
		},
		{
			image: sp104,
			caption: '',
			filename: '2025-06-11-142403.jpg'
		},
		{
			image: sp105,
			caption: '',
			filename: '2025-06-11-155506.jpg'
		},
		{
			image: sp106,
			caption: '',
			filename: '2025-06-11-172024.jpg'
		},
		{
			image: sp107,
			caption: '',
			filename: '2025-06-12-160951.jpg'
		},
		{
			image: sp108,
			caption: '',
			filename: '2025-06-12-161104.jpg'
		},
		{
			image: sp109,
			caption: '',
			filename: '2025-06-12-161538.jpg'
		},
		{
			image: sp110,
			caption: '',
			filename: '2025-06-12-171611.jpg'
		},
		{
			image: sp111,
			caption: '',
			filename: '2025-06-12-181113.jpg'
		},
		{
			image: sp112,
			caption: '',
			filename: '2025-06-12-181506.jpg'
		},
		{
			image: sp113,
			caption: '',
			filename: '2025-06-14-121735.jpg'
		},
		{
			image: sp114,
			caption: '',
			filename: '2025-06-14-142318.jpg'
		},
		{
			image: sp115,
			caption: '',
			filename: '2025-06-14-143024.jpg'
		},
		{
			image: sp116,
			caption: '',
			filename: '2025-06-14-143806.jpg'
		},
		{
			image: sp117,
			caption: '',
			filename: '2025-06-14-152909.jpg'
		},
		{
			image: sp118,
			caption: '',
			filename: '2025-06-15-134409.jpg'
		},
		{
			image: sp119,
			caption: '',
			filename: '2025-06-16-113129.jpg'
		},
		{
			image: sp120,
			caption: '',
			filename: '2025-06-16-135108.jpg'
		},
		{
			image: sp121,
			caption: '',
			filename: '2025-06-18-145139.jpg'
		},
		{
			image: sp122,
			caption: '',
			filename: '2025-06-19-155542.jpg'
		},
		{
			image: sp123,
			caption: '',
			filename: '2025-06-20-120909.jpg'
		},
		{
			image: sp124,
			caption: '',
			filename: '2025-06-20-122305.jpg'
		},
		{
			image: sp125,
			caption: '',
			filename: '2025-06-21-101451.jpg'
		},
		{
			image: sp126,
			caption: '',
			filename: '2025-06-21-150523.jpg'
		},
		{
			image: sp127,
			caption: '',
			filename: '2025-06-22-133054.jpg'
		},
		{
			image: sp128,
			caption: '',
			filename: '2025-06-22-133504.jpg'
		},
		{
			image: sp129,
			caption: '',
			filename: '2025-06-22-143725.jpg'
		},
		{
			image: sp130,
			caption: '',
			filename: '2025-06-22-144035.jpg'
		},
		{
			image: sp131,
			caption: '',
			filename: '2025-06-22-144142.jpg'
		},
		{
			image: sp132,
			caption: '',
			filename: '2025-06-23-104707.jpg'
		},
		{
			image: sp133,
			caption: '',
			filename: '2025-06-23-104733.jpg'
		},
		{
			image: sp134,
			caption: '',
			filename: '2025-06-23-111258.jpg'
		},
		{
			image: sp135,
			caption: '',
			filename: '2025-06-23-111309.jpg'
		},
		{
			image: sp136,
			caption: '',
			filename: '2025-06-23-112046.jpg'
		},
		{
			image: sp137,
			caption: '',
			filename: '2025-06-23-112841.jpg'
		},
		{
			image: sp138,
			caption: '',
			filename: '2025-06-23-112915.jpg'
		},
		{
			image: sp139,
			caption: '',
			filename: '2025-06-23-113701.jpg'
		},
		{
			image: sp140,
			caption: '',
			filename: '2025-06-23-114944.jpg'
		},
		{
			image: sp141,
			caption: '',
			filename: '2025-06-23-120105.jpg'
		},
		{
			image: sp142,
			caption: '',
			filename: '2025-06-23-121940.jpg'
		},
		{
			image: sp143,
			caption: '',
			filename: '2025-06-23-124228.jpg'
		},
		{
			image: sp144,
			caption: '',
			filename: '2025-06-23-144235.jpg'
		},
		{
			image: sp145,
			caption: '',
			filename: '2025-06-24-110550.jpg'
		},
		{
			image: sp146,
			caption: '',
			filename: '2025-06-24-111215.jpg'
		},
		{
			image: sp147,
			caption: '',
			filename: '2025-06-24-112939.jpg'
		},
		{
			image: sp148,
			caption: '',
			filename: '2025-06-24-113147.jpg'
		},
		{
			image: sp149,
			caption: '',
			filename: '2025-06-24-115735.jpg'
		},
		{
			image: sp150,
			caption: '',
			filename: '2025-06-24-131046.jpg'
		},
		{
			image: sp151,
			caption: '',
			filename: '2025-06-24-131107.jpg'
		},
		{
			image: sp152,
			caption: '',
			filename: '2025-06-24-143225.jpg'
		},
		{
			image: sp153,
			caption: '',
			filename: '2025-06-24-145603.jpg'
		},
		{
			image: sp154,
			caption: '',
			filename: '2025-06-24-154344.jpg'
		},
		{
			image: sp155,
			caption: '',
			filename: '2025-06-27-204245.jpg'
		},
		{
			image: sp156,
			caption: '',
			filename: '2025-06-27-205525.jpg'
		},
		{
			image: sp157,
			caption: '',
			filename: '2025-06-27-205740.jpg'
		},
		{
			image: sp158,
			caption: '',
			filename: '2025-06-30-153149.jpg'
		},
		{
			image: sp159,
			caption: '',
			filename: '2025-06-30-185041.jpg'
		},
		{
			image: sp160,
			caption: '',
			filename: 'caracoles.jpg'
		},
		{
			image: sp161,
			caption: '',
			filename: 'laRodaForecast.jpg'
		},
		{
			image: sp162,
			caption: '',
			filename: 'laRodaPlatform.jpg'
		},
		{
			image: sp163,
			caption: '',
			filename: 'laRodaSign.jpg'
		},
		{
			image: sp164,
			caption: '',
			filename: 'madridStation.jpg'
		},
		{
			image: sp165,
			caption: '',
			filename: 'sheep.jpg'
		},
		{
			image: sp166,
			caption: '',
			filename: 'shepherd.jpg'
		},
		{
			image: sp167,
			caption: '',
			filename: 'trainTemp.jpg'
		},
		{
			image: sp168,
			caption: '',
			filename: '2025-07-02-180230.jpg'
		},
		{
			image: sp169,
			caption: '',
			filename: '2025-07-02-180833.jpg'
		},
		{
			image: sp170,
			caption: '',
			filename: '2025-07-02-190721.jpg'
		},
		{
			image: sp171,
			caption: '',
			filename: '2025-07-02-204209.jpg'
		},
		{
			image: sp172,
			caption: '',
			filename: '2025-07-04-133845.jpg'
		},
		{
			image: sp173,
			caption: '',
			filename: '2025-07-04-133920.jpg'
		},
		{
			image: sp174,
			caption: '',
			filename: '2025-07-04-174852.jpg'
		},
		{
			image: sp175,
			caption: '',
			filename: '2025-07-04-175122.jpg'
		},
		{
			image: sp176,
			caption: '',
			filename: '2025-07-04-175208.jpg'
		}
	];
</script>

<div class="container wall-art-page">
	<div class="top-matter">
		<HomeIcon fontSize="clamp(10px, 1.75vw, 20px)" linked={true} />
		<div class="title">{title}</div>
		<Spacer fontSize="clamp(10px, 1.75vw, 20px)" />
	</div>
	<main class="album-page">
		{#each imagesArray as img, index}
			<div class="thumbnail">
				<button
					class="thumbnail-button"
					aria-label="Enlarge photograph {index + 1} of {title}"
					onclick={() => imageModal.open(index)}
				>
					<enhanced:img
						src={img.image}
						sizes="(min-width:1920px) 1800px, (min-width:1080px) 1080px, (min-width:768px) 768px"
						alt=""
					/>
				</button>
				<div class="caption">{@html img.caption}</div>
				<div class="filename">({@html img.filename})</div>
			</div>
		{/each}
	</main>
</div>

<ImageModal bind:this={imageModal} {imagesArray} {title} />

<style>
	enhanced\:img {
		border: 1px solid black;
		box-shadow: 0 0 0.5em 0.15em grey;
		height: auto;
		width: 100%;
	}
</style>
