<script>
	import HomeIcon from '#lib/components/HomeIcon.svelte';
	import ImageModal from '#lib/components/ImageModal.svelte';
	import Spacer from '#lib/components/Spacer.svelte';
	import '#lib/styling/app.scss';

	let title = 'The Ruta de la Plata, southwards';
	let imageModal = $state();

	const modules = /** @type {Record<string, import('@sveltejs/enhanced-img').Picture>} */ (
		import.meta.glob('/src/lib/images/2024SpainAndPortugal/*.jpg', {
			eager: true,
			query: { enhanced: true },
			import: 'default'
		})
	);

	/** @param {string} name */
	const img = (name) => ({
		image: modules[`/src/lib/images/2024SpainAndPortugal/${name}`],
		filename: name
	});

	export const imagesArray = [
		{
			...img('2024-05-02-125625.jpg'),
			caption: 'Somewhere in South-East London (on my ride to the train to the Portsmouth ferry)'
		},
		{
			...img('2024-05-02-125643.jpg'),
			caption: 'South-East London'
		},
		{
			...img('2024-05-03-152325.jpg'),
			caption: 'On the ferry from Portsmouth to Santander'
		},
		{
			...img('2024-05-04-152522.jpg'),
			caption:
				'The narrow-gauge Fev&eacute; railway along the north coast is very bicycle-friendly. Santander to Oviedo.'
		},
		{
			...img('2024-05-05-160954.jpg'),
			caption: 'Oviedo'
		},
		{
			...img('2024-05-05-161813.jpg'),
			caption: 'Oviedo'
		},
		{
			...img('2024-05-05-163011.jpg'),
			caption: 'Umbrellas appear to be standard equipment!'
		},
		{
			...img('2024-05-05-165540.jpg'),
			caption: 'Oviedo'
		},
		{
			...img('2024-05-05-165729.jpg'),
			caption: 'The Camino Primitivo starts in Oviedo'
		},
		{
			...img('2024-05-05-170326.jpg'),
			caption: 'Oviedo'
		},
		{
			...img('2024-05-07-125106.jpg'),
			caption: 'Oviedo'
		},
		{
			...img('2024-05-08-120238.jpg'),
			caption: 'It gets hilly immediately south of Oviedo'
		},
		{
			...img('2024-05-08-130522.jpg'),
			caption: 'Beautiful countryside.'
		},
		{
			...img('2024-05-08-130538.jpg'),
			caption: 'Quiet lanes and not too hot. Quite magical.'
		},
		{
			...img('2024-05-08-144643.jpg'),
			caption: 'These are the Cantabrian mountains.'
		},
		{
			...img('2024-05-11-125619.jpg'),
			caption: 'Climbing south from Pola de Lena; a hard day with accompanying rain.'
		},

		{
			...img('2024-05-11-151131.jpg'),
			caption: 'But rewarding views approaching the pass.'
		},
		{
			...img('2024-05-11-163745.jpg'),
			caption: "There's even a skihill up here."
		},
		{
			...img('2024-05-11-165755.jpg'),
			caption: 'Weak legs and a heavy bike: There was a lot of pushing the bike on this day.'
		},
		{
			...img('2024-05-11-180051.jpg'),
			caption: 'A rest at the pass.'
		},
		{
			...img('2024-05-11-181626.jpg'),
			caption: 'Gentle downhill with better weather, over the mountains and into the rain shadow.'
		},
		{
			...img('2024-05-11-185737.jpg'),
			caption: 'Plenty to keep rock-climbers occupied.'
		},
		{
			...img('2024-05-12-085213.jpg'),
			caption: 'Villamanin, where a youth hostel provided inexpensive accommodation.'
		},
		{
			...img('2024-05-12-090315.jpg'),
			caption: 'Villamanin.'
		},
		{
			...img('2024-05-12-133951.jpg'),
			caption: 'Villamanin.'
		},
		{
			...img('2024-05-12-134752.jpg'),
			caption: 'The railway station, Villamanin. One train stops here everyday'
		},
		{
			...img('2024-05-12-153544.jpg'),
			caption: 'An easy day down to Le&oacute;n, worthy of few stops to enjoy the surroundings'
		},
		{
			...img('2024-05-12-175945.jpg'),
			caption: 'A bike shop on the outskirts of Le&oacute;n'
		},
		{
			...img('2024-05-12-180010.jpg'),
			caption: 'Bike shop detail'
		},
		{
			...img('2024-05-12-180351.jpg'),
			caption: 'Another bike shop on the outskirts of Le&oacute;n'
		},
		{
			...img('2024-05-14-121055.jpg'),
			caption:
				'Le&oacute;n, with the camino route marked in shells, and the cathedral in the background'
		}
	];
</script>

<div class="container wall-art-page">
	<div class="top-matter">
		<HomeIcon fontSize="clamp(10px, 1.75vw, 20px)" linked={true} />
		<div class="title">{title}</div>
		<Spacer fontSize="clamp(10px, 1.75vw, 20px)" />
	</div>
	<main>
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
