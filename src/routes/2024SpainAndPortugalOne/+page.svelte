<script>
	import HomeIcon from '#lib/components/HomeIcon.svelte';
	import ImageModal from '#lib/components/ImageModal.svelte';
	import Spacer from '#lib/components/Spacer.svelte';
	import '#lib/styling/app.scss';

	let title = '2024 Spain and Portugal I';
	let imageModal = $state();

	import sp01 from '#lib/images/2024SpainAndPortugal/05/2024-05-02-125625.jpg?enhanced';
	import sp02 from '#lib/images/2024SpainAndPortugal/05/2024-05-02-125643.jpg?enhanced';
	import sp03 from '#lib/images/2024SpainAndPortugal/05/2024-05-03-152325.jpg?enhanced';
	import sp04 from '#lib/images/2024SpainAndPortugal/05/2024-05-04-152522.jpg?enhanced';
	import sp05 from '#lib/images/2024SpainAndPortugal/05/2024-05-05-160954.jpg?enhanced';
	import sp06 from '#lib/images/2024SpainAndPortugal/05/2024-05-05-161813.jpg?enhanced';
	import sp07 from '#lib/images/2024SpainAndPortugal/05/2024-05-05-163011.jpg?enhanced';
	import sp08 from '#lib/images/2024SpainAndPortugal/05/2024-05-05-165540.jpg?enhanced';
	import sp09 from '#lib/images/2024SpainAndPortugal/05/2024-05-05-165729.jpg?enhanced';
	import sp10 from '#lib/images/2024SpainAndPortugal/05/2024-05-05-170326.jpg?enhanced';
	import sp11 from '#lib/images/2024SpainAndPortugal/05/2024-05-07-125106.jpg?enhanced';
	import sp12 from '#lib/images/2024SpainAndPortugal/05/2024-05-08-120238.jpg?enhanced';
	import sp13 from '#lib/images/2024SpainAndPortugal/05/2024-05-08-130522.jpg?enhanced';
	import sp14 from '#lib/images/2024SpainAndPortugal/05/2024-05-08-130538.jpg?enhanced';
	import sp15 from '#lib/images/2024SpainAndPortugal/05/2024-05-08-144643.jpg?enhanced';
	import sp16 from '#lib/images/2024SpainAndPortugal/05/2024-05-11-125619.jpg?enhanced';
	import sp17 from '#lib/images/2024SpainAndPortugal/05/2024-05-11-151131.jpg?enhanced';
	import sp18 from '#lib/images/2024SpainAndPortugal/05/2024-05-11-163745.jpg?enhanced';
	import sp018 from '#lib/images/2024SpainAndPortugal/05/2024-05-11-165755.jpg?enhanced';
	import sp19 from '#lib/images/2024SpainAndPortugal/05/2024-05-11-180051.jpg?enhanced';
	import sp20 from '#lib/images/2024SpainAndPortugal/05/2024-05-11-181626.jpg?enhanced';
	import sp21 from '#lib/images/2024SpainAndPortugal/05/2024-05-11-185737.jpg?enhanced';
	import sp22 from '#lib/images/2024SpainAndPortugal/05/2024-05-12-085213.jpg?enhanced';
	import sp23 from '#lib/images/2024SpainAndPortugal/05/2024-05-12-090315.jpg?enhanced';
	import sp24 from '#lib/images/2024SpainAndPortugal/05/2024-05-12-133951.jpg?enhanced';
	import sp25 from '#lib/images/2024SpainAndPortugal/05/2024-05-12-134752.jpg?enhanced';
	import sp26 from '#lib/images/2024SpainAndPortugal/05/2024-05-12-153544.jpg?enhanced';
	import sp27 from '#lib/images/2024SpainAndPortugal/05/2024-05-12-175945.jpg?enhanced';
	import sp027 from '#lib/images/2024SpainAndPortugal/05/2024-05-12-180010.jpg?enhanced';
	import sp28 from '#lib/images/2024SpainAndPortugal/05/2024-05-12-180351.jpg?enhanced';
	import sp29 from '#lib/images/2024SpainAndPortugal/05/2024-05-14-121055.jpg?enhanced';
	import sp30 from '#lib/images/2024SpainAndPortugal/05/2024-05-14-121141.jpg?enhanced';
	import sp31 from '#lib/images/2024SpainAndPortugal/05/2024-05-14-121317.jpg?enhanced';
	import sp32 from '#lib/images/2024SpainAndPortugal/05/2024-05-14-123028.jpg?enhanced';
	import sp33 from '#lib/images/2024SpainAndPortugal/05/2024-05-14-123402.jpg?enhanced';
	import sp34 from '#lib/images/2024SpainAndPortugal/05/2024-05-14-123634.jpg?enhanced';
	// import sp35 from '#lib/images/2024SpainAndPortugal/05/2024-05-14-123744.jpg?enhanced';
	// import sp36 from '#lib/images/2024SpainAndPortugal/05/2024-05-14-123904.jpg?enhanced';
	import sp37 from '#lib/images/2024SpainAndPortugal/05/2024-05-14-130051.jpg?enhanced';
	import sp38 from '#lib/images/2024SpainAndPortugal/05/2024-05-14-130328.jpg?enhanced';
	import sp39 from '#lib/images/2024SpainAndPortugal/05/2024-05-14-131511.jpg?enhanced';
	import sp40 from '#lib/images/2024SpainAndPortugal/05/2024-05-14-131827.jpg?enhanced';
	import sp41 from '#lib/images/2024SpainAndPortugal/05/2024-05-16-140830.jpg?enhanced';
	import sp42 from '#lib/images/2024SpainAndPortugal/05/2024-05-16-140917.jpg?enhanced';
	import sp43 from '#lib/images/2024SpainAndPortugal/05/2024-05-16-140930.jpg?enhanced';
	import sp44 from '#lib/images/2024SpainAndPortugal/05/2024-05-16-151818.jpg?enhanced';
	import sp45 from '#lib/images/2024SpainAndPortugal/05/2024-05-16-151832.jpg?enhanced';
	import sp46 from '#lib/images/2024SpainAndPortugal/05/2024-05-16-171435.jpg?enhanced';
	import sp47 from '#lib/images/2024SpainAndPortugal/05/2024-05-17-113336.jpg?enhanced';
	import sp48 from '#lib/images/2024SpainAndPortugal/05/2024-05-17-141845.jpg?enhanced';
	import sp49 from '#lib/images/2024SpainAndPortugal/05/2024-05-17-142451.jpg?enhanced';
	import sp50 from '#lib/images/2024SpainAndPortugal/05/2024-05-17-150120.jpg?enhanced';
	import sp51 from '#lib/images/2024SpainAndPortugal/05/2024-05-17-153815.jpg?enhanced';
	import sp52 from '#lib/images/2024SpainAndPortugal/05/2024-05-17-154535.jpg?enhanced';
	import sp53 from '#lib/images/2024SpainAndPortugal/05/2024-05-17-160718.jpg?enhanced';
	import sp54 from '#lib/images/2024SpainAndPortugal/05/2024-05-18-125246.jpg?enhanced';
	import sp55 from '#lib/images/2024SpainAndPortugal/05/2024-05-19-115518.jpg?enhanced';
	import sp56 from '#lib/images/2024SpainAndPortugal/05/2024-05-19-120459.jpg?enhanced';
	import sp57 from '#lib/images/2024SpainAndPortugal/05/2024-05-19-122551.jpg?enhanced';
	import sp58 from '#lib/images/2024SpainAndPortugal/05/2024-05-19-131057.jpg?enhanced';
	import sp59 from '#lib/images/2024SpainAndPortugal/05/2024-05-19-155358.jpg?enhanced';
	import sp60 from '#lib/images/2024SpainAndPortugal/05/2024-05-19-160457.jpg?enhanced';
	import sp61 from '#lib/images/2024SpainAndPortugal/05/2024-05-19-160606.jpg?enhanced';
	import sp62 from '#lib/images/2024SpainAndPortugal/05/2024-05-20-121359.jpg?enhanced';
	import sp63 from '#lib/images/2024SpainAndPortugal/05/2024-05-21-111158.jpg?enhanced';
	import sp64 from '#lib/images/2024SpainAndPortugal/05/2024-05-21-112230.jpg?enhanced';
	import sp65 from '#lib/images/2024SpainAndPortugal/05/2024-05-21-112453.jpg?enhanced';
	import sp66 from '#lib/images/2024SpainAndPortugal/05/2024-05-21-115832.jpg?enhanced';
	import sp67 from '#lib/images/2024SpainAndPortugal/05/2024-05-21-120002.jpg?enhanced';
	import sp68 from '#lib/images/2024SpainAndPortugal/05/2024-05-21-131751.jpg?enhanced';
	import sp69 from '#lib/images/2024SpainAndPortugal/05/2024-05-21-133751.jpg?enhanced';
	import sp70 from '#lib/images/2024SpainAndPortugal/05/2024-05-21-133854.jpg?enhanced';
	import sp71 from '#lib/images/2024SpainAndPortugal/05/2024-05-21-141345.jpg?enhanced';
	import sp72 from '#lib/images/2024SpainAndPortugal/05/2024-05-21-150501-1.jpg?enhanced';
	import sp73 from '#lib/images/2024SpainAndPortugal/05/2024-05-21-151251.jpg?enhanced';
	import sp74 from '#lib/images/2024SpainAndPortugal/05/2024-05-22-110639.jpg?enhanced';
	import sp75 from '#lib/images/2024SpainAndPortugal/05/2024-05-22-111427.jpg?enhanced';
	import sp76 from '#lib/images/2024SpainAndPortugal/05/2024-05-22-133858.jpg?enhanced';
	import sp77 from '#lib/images/2024SpainAndPortugal/05/2024-05-22-160905.jpg?enhanced';
	import sp78 from '#lib/images/2024SpainAndPortugal/05/2024-05-22-162508.jpg?enhanced';
	import sp79 from '#lib/images/2024SpainAndPortugal/05/2024-05-22-183532.jpg?enhanced';
	import sp80 from '#lib/images/2024SpainAndPortugal/05/2024-05-23-092732.jpg?enhanced';
	import sp81 from '#lib/images/2024SpainAndPortugal/05/2024-05-23-103712.jpg?enhanced';
	import sp82 from '#lib/images/2024SpainAndPortugal/05/2024-05-23-103936.jpg?enhanced';
	import sp83 from '#lib/images/2024SpainAndPortugal/05/2024-05-24-092515.jpg?enhanced';
	import sp84 from '#lib/images/2024SpainAndPortugal/05/2024-05-24-093528.jpg?enhanced';
	import sp85 from '#lib/images/2024SpainAndPortugal/05/2024-05-24-103947.jpg?enhanced';
	import sp86 from '#lib/images/2024SpainAndPortugal/05/2024-05-24-110352.jpg?enhanced';
	import sp87 from '#lib/images/2024SpainAndPortugal/05/2024-05-24-115409.jpg?enhanced';
	import sp88 from '#lib/images/2024SpainAndPortugal/05/2024-05-24-125921.jpg?enhanced';
	import sp89 from '#lib/images/2024SpainAndPortugal/05/2024-05-25-114055.jpg?enhanced';
	import sp90 from '#lib/images/2024SpainAndPortugal/05/2024-05-25-120325.jpg?enhanced';
	import sp91 from '#lib/images/2024SpainAndPortugal/05/2024-05-27-113807.jpg?enhanced';
	import sp92 from '#lib/images/2024SpainAndPortugal/05/2024-05-27-164521.jpg?enhanced';
	import sp93 from '#lib/images/2024SpainAndPortugal/05/2024-05-28-155727.jpg?enhanced';
	import sp94 from '#lib/images/2024SpainAndPortugal/05/2024-05-28-161719.jpg?enhanced';
	import sp95 from '#lib/images/2024SpainAndPortugal/05/2024-05-28-181919.jpg?enhanced';
	import sp96 from '#lib/images/2024SpainAndPortugal/05/2024-05-29-164249.jpg?enhanced';
	import sp97 from '#lib/images/2024SpainAndPortugal/05/2024-05-30-095422.jpg?enhanced';
	import sp98 from '#lib/images/2024SpainAndPortugal/05/2024-05-30-100221.jpg?enhanced';
	import sp99 from '#lib/images/2024SpainAndPortugal/05/2024-05-31-185458.jpg?enhanced';
	import sp100 from '#lib/images/2024SpainAndPortugal/05/2024-05-31-191730.jpg?enhanced';
	import sp101 from '#lib/images/2024SpainAndPortugal/05/2024-05-31-191738.jpg?enhanced';
	import sp102 from '#lib/images/2024SpainAndPortugal/05/2024-05-31-194359.jpg?enhanced';

	export const imagesArray = [
		{
			image: sp01,
			caption: 'Somewhere in South-East London (on my ride to the train to the Portsmouth ferry)',
			filename: '2024-05-02-125625.jpg'
		},
		{
			image: sp02,
			caption: 'South-East London',
			filename: '2024-05-02-125643.jpg'
		},
		{
			image: sp03,
			caption: 'On the ferry from Portsmouth to Santander',
			filename: '2024-05-03-152325.jpg'
		},
		{
			image: sp04,
			caption:
				'The narrow-gauge Fev&eacute; railway along the north coast is very bicycle-friendly. Santander to Oviedo.',
			filename: '2024-05-04-152522.jpg'
		},
		{
			image: sp05,
			caption: 'Oviedo',
			filename: '2024-05-05-165729.jpg'
		},
		{
			image: sp06,
			caption: 'Oviedo',
			filename: '2024-05-05-161813.jpg'
		},
		{
			image: sp07,
			caption: 'Umbrellas appear to be standard equipment!',
			filename: '2024-05-05-163011.jpg'
		},
		{
			image: sp08,
			caption: 'Oviedo',
			filename: '2024-05-05-165540.jpg'
		},
		{
			image: sp09,
			caption: 'The Camino Primitivo starts in Oviedo',
			filename: '2024-05-05-165729.jpg'
		},
		{
			image: sp10,
			caption: 'Oviedo',
			filename: '2024-05-05-170326.jpg'
		},
		{
			image: sp11,
			caption: 'Oviedo',
			filename: '2024-05-07-125106.jpg'
		},
		{
			image: sp12,
			caption: 'It gets hilly immediately south of Oviedo',
			filename: '2024-05-08-120238.jpg'
		},
		{
			image: sp13,
			caption: 'Beautiful countryside.',
			filename: '2024-05-08-130522.jpg'
		},
		{
			image: sp14,
			caption: 'Quiet lanes and not too hot. Quite magical.',
			filename: '2024-05-08-44643.jpg'
		},
		{
			image: sp15,
			caption: 'These are the Cantabrian mountains.',
			filename: '2024-05-08-144643.jpg'
		},
		{
			image: sp16,
			caption: 'Climbing south from Pola de Lena; a hard day with accompanying rain.',
			filename: '2024-05-11-125619.jpg'
		},

		{
			image: sp17,
			caption: 'But rewarding views approaching the pass.',
			filename: '2024-05-11-151131.jpg'
		},
		{
			image: sp18,
			caption: "There's even a skihill up here.",
			filename: '2024-05-11-163745.jpg'
		},
		{
			image: sp018,
			caption: 'Weak legs and a heavy bike: There was a lot of pushing the bike on this day.',
			filename: '2024-05-11-165755.jpg'
		},
		{
			image: sp19,
			caption: 'A rest at the pass.',
			filename: '2024-05-11-180051.jpg'
		},
		{
			image: sp20,
			caption: 'Gentle downhill with better weather, over the mountains and into the rain shadow.',
			filename: '2024-05-11-181626.jpg'
		},
		{
			image: sp21,
			caption: 'Plenty to keep rock-climbers occupied.',
			filename: '2024-05-11-185737.jpg'
		},
		{
			image: sp22,
			caption: 'Villamanin, where a youth hostel provided inexpensive accommodation.',
			filename: '2024-05-12-085213.jpg'
		},
		{
			image: sp23,
			caption: 'Villamanin.',
			filename: '2024-05-12-133951.jpg'
		},
		{
			image: sp24,
			caption: 'Villamanin.',
			filename: '2024-05-12-133951.jpg'
		},
		{
			image: sp25,
			caption: 'The railway station, Villamanin. One train stops here everyday',
			filename: '2024-05-12-134752.jpg'
		},
		{
			image: sp26,
			caption: 'An easy day down to Le&oacute;n, worthy of few stops to enjoy the surroundings',
			filename: '2024-05-12-153544.jpg'
		},
		{
			image: sp27,
			caption: 'A bike shop on the outskirts of Le&oacute;n',
			filename: '2024-05-12-180010.jpg'
		},
		{
			image: sp027,
			caption: 'Bike shop detail',
			filename: '2024-05-12-180010.jpg'
		},
		{
			image: sp28,
			caption: 'Another bike shop on the outskirts of Le&oacute;n',
			filename: '2024-05-12-180351.jpg'
		},
		{
			image: sp29,
			caption: 'Le&oacute;n Cathedral',
			filename: '2024-05-14-121055.jpg'
		},
		{
			image: sp30,
			caption: 'Le&oacute;n Cathedral',
			filename: '2024-05-14-121055.jpg'
		},
		{
			image: sp31,
			caption: 'Le&oacute;n Cathedral',
			filename: '2024-05-14-121317.jpg'
		},
		{
			image: sp32,
			caption: 'Le&oacute;n Cathedral',
			filename: '2024-05-14-123028.jpg'
		},
		{
			image: sp33,
			caption: 'Le&oacute;n Cathedral',
			filename: '2024-05-14-123402.jpg'
		},
		{
			image: sp34,
			caption: 'Le&oacute;n Cathedral',
			filename: '2024-05-14-123634.jpg'
		},
		// {
		// 	image: sp35,
		// 	caption: 'Le&oacute;n Cathedral',
		// 	filename: '2024-05-14-123744.jpg'
		// },
		// {
		// 	image: sp36,
		// 	caption: 'Le&oacute;n Cathedral',
		// 	filename: '2024-05-14-123904.jpg'
		// },
		{
			image: sp37,
			caption: 'Le&oacute;n Cathedral',
			filename: '2024-05-14-130051.jpg'
		},
		{
			image: sp38,
			caption: 'Le&oacute;n Cathedral',
			filename: '2024-05-14-130328.jpg'
		},
		{
			image: sp39,
			caption: 'Le&oacute;n',
			filename: '2024-05-14-131511.jpg'
		},
		{
			image: sp40,
			caption: 'Le&oacute;n',
			filename: '2024-05-14-131827.jpg'
		},
		{
			image: sp41,
			caption: 'West of Le&oacute;n, sharing the route with the Camino Franc&eacute;s for a while',
			filename: '2024-05-16-140830.jpg'
		},
		{
			image: sp42,
			caption: 'West of Le&oacute;n, sharing the route with the Camino Franc&eacute;s',
			filename: '2024-05-16-140917.jpg'
		},
		{
			image: sp43,
			caption: 'West of Le&oacute;n, sharing the route with the Camino Franc&eacute;s',
			filename: '2024-05-16-140930.jpg'
		},
		{
			image: sp44,
			caption: 'A small town, west of Le&oacute;n',
			filename: '2024-05-16-151818.jpg'
		},
		{
			image: sp45,
			caption: 'A small town, west of Le&oacute;n',
			filename: '2024-05-16-151832.jpg'
		},
		{
			image: sp46,
			caption: 'Storks aplenty',
			filename: '2024-05-16-171435.jpg'
		},
		{
			image: sp47,
			caption: 'Back heading south on the Ruta de La Plata',
			filename: '2024-05-17-113336.jpg'
		},
		{
			image: sp48,
			caption: 'Picking dirt road options from cycle.travel. ',
			filename: '2024-05-17-141845.jpg'
		},
		{
			image: sp49,
			caption: 'Empty farmland, lovely riding and surroundings.',
			filename: '2024-05-17-142451.jpg'
		},
		{
			image: sp50,
			caption: 'Quiet riding, no-one about...',
			filename: '2024-05-17-150120.jpg'
		},
		{
			image: sp51,
			caption: 'Afternoon storms building',
			filename: '2024-05-17-153815.jpg'
		},
		{
			image: sp52,
			caption: '',
			filename: '2024-05-17-154535.jpg'
		},
		{
			image: sp53,
			caption: '',
			filename: '2024-05-17-160718.jpg'
		},
		{
			image: sp54,
			caption: 'Benavente, ',
			filename: '2024-05-18-125246.jpg'
		},
		{
			image: sp55,
			caption: '',
			filename: '2024-05-19-115518.jpg'
		},
		{
			image: sp56,
			caption: '',
			filename: '2024-05-19-120459.jpg'
		},
		{
			image: sp57,
			caption: '',
			filename: '2024-05-19-122551.jpg'
		},
		{
			image: sp58,
			caption: '',
			filename: '2024-05-19-131057.jpg'
		},
		{
			image: sp59,
			caption: '',
			filename: '2024-05-19-155358.jpg'
		},
		{
			image: sp60,
			caption: '',
			filename: '2024-05-19-160457.jpg'
		},
		{
			image: sp61,
			caption: '',
			filename: '2024-05-19-160606.jpg'
		},
		{
			image: sp62,
			caption: '',
			filename: '2024-05-20-121359.jpg'
		},
		{
			image: sp63,
			caption: '',
			filename: '2024-05-21-111158.jpg'
		},
		{
			image: sp64,
			caption: '',
			filename: '2024-05-21-112230.jpg'
		},
		{
			image: sp65,
			caption: '',
			filename: '2024-05-21-112453.jpg'
		},
		{
			image: sp66,
			caption: '',
			filename: '2024-05-21-115832.jpg'
		},
		{
			image: sp67,
			caption: '',
			filename: '2024-05-21-120002.jpg'
		},
		{
			image: sp68,
			caption: '',
			filename: '2024-05-21-131751.jpg'
		},
		{
			image: sp69,
			caption: '',
			filename: '2024-05-21-133751.jpg'
		},
		{
			image: sp70,
			caption: '',
			filename: '2024-05-21-133854.jpg'
		},
		{
			image: sp71,
			caption: '',
			filename: '2024-05-21-141345.jpg'
		},
		{
			image: sp72,
			caption: '',
			filename: '2024-05-21-150501-1.jpg'
		},
		{
			image: sp73,
			caption: '',
			filename: '2024-05-21-151251.jpg'
		},
		{
			image: sp74,
			caption: '',
			filename: '2024-05-22-110639.jpg'
		},
		{
			image: sp75,
			caption: '',
			filename: '2024-05-22-111427.jpg'
		},
		{
			image: sp76,
			caption: '',
			filename: '2024-05-22-133858.jpg'
		},
		{
			image: sp77,
			caption: '',
			filename: '2024-05-22-160905.jpg'
		},
		{
			image: sp78,
			caption: '',
			filename: '2024-05-22-162508.jpg'
		},
		{
			image: sp79,
			caption: '',
			filename: '2024-05-22-183532.jpg'
		},
		{
			image: sp80,
			caption: '',
			filename: '2024-05-23-092732.jpg'
		},
		{
			image: sp81,
			caption: '',
			filename: '2024-05-23-103712.jpg'
		},
		{
			image: sp82,
			caption: '',
			filename: '2024-05-23-103936.jpg'
		},
		{
			image: sp83,
			caption: '',
			filename: '2024-05-24-092515.jpg'
		},
		{
			image: sp84,
			caption: '',
			filename: '2024-05-24-093528.jpg'
		},
		{
			image: sp85,
			caption: '',
			filename: '2024-05-24-103947.jpg'
		},
		{
			image: sp86,
			caption: '',
			filename: '2024-05-24-110352.jpg'
		},
		{
			image: sp87,
			caption: '',
			filename: '2024-05-24-115409.jpg'
		},
		{
			image: sp88,
			caption: '',
			filename: '2024-05-24-125921.jpg'
		},
		{
			image: sp89,
			caption: '',
			filename: '2024-05-25-114055.jpg'
		},
		{
			image: sp90,
			caption: '',
			filename: '2024-05-25-120325.jpg'
		},
		{
			image: sp91,
			caption: '',
			filename: '2024-05-27-113807.jpg'
		},
		{
			image: sp92,
			caption: '',
			filename: '2024-05-27-164521.jpg'
		},
		{
			image: sp93,
			caption: '',
			filename: '2024-05-28-155727.jpg'
		},
		{
			image: sp94,
			caption: '',
			filename: '2024-05-28-161719.jpg'
		},
		{
			image: sp95,
			caption: '',
			filename: '2024-05-28-181919.jpg'
		},
		{
			image: sp96,
			caption: '',
			filename: '2024-05-29-164249.jpg'
		},
		{
			image: sp97,
			caption: '',
			filename: '2024-05-30-095422.jpg'
		},
		{
			image: sp98,
			caption: '',
			filename: '2024-05-30-100221.jpg'
		},
		{
			image: sp99,
			caption: '',
			filename: '2024-05-31-185485.jpg'
		},
		{
			image: sp100,
			caption: '',
			filename: '2024-05-31-191730.jpg'
		},
		{
			image: sp101,
			caption: '',
			filename: '2024-05-31-191738.jpg'
		},
		{
			image: sp102,
			caption: '',
			filename: '2024-05-31-194359.jpg'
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
