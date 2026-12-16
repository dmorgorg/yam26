<script>
	import HomeIcon from '#lib/components/HomeIcon.svelte';
	import ImageModal from '#lib/components/ImageModal.svelte';
	import Spacer from '#lib/components/Spacer.svelte';
	import '#lib/styling/app.scss';
	import wallArt01 from '#lib/images/2024SpainAndPortugal/05/2024-05-02-125625.jpg?enhanced';
	import wallArt02 from '#lib/images/2024SpainAndPortugal/05/2024-05-02-125643.jpg?enhanced';
	import wallArt03 from '#lib/images/2024SpainAndPortugal/05/2024-05-05-161813.jpg?enhanced';
	import wallArt04 from '#lib/images/2024SpainAndPortugal/05/2024-05-05-165729.jpg?enhanced';
	import wallArt05 from '#lib/images/2024SpainAndPortugal/05/2024-05-12-133951.jpg?enhanced';
	import wallArt06 from '#lib/images/2024SpainAndPortugal/05/2024-05-12-180010.jpg?enhanced';
	import wallArt07 from '#lib/images/2024SpainAndPortugal/05/2024-05-12-180351.jpg?enhanced';
	import wallArt08 from '#lib/images/2024SpainAndPortugal/05/2024-05-16-151818.jpg?enhanced';
	import wallArt09 from '#lib/images/2024SpainAndPortugal/05/2024-05-16-151832.jpg?enhanced';

	let title = 'Wall Art';
	let imageModal = $state();

	/** @type {{ image: import('@sveltejs/enhanced-img').Picture, caption: string, filename?: string }[]} */
	export const imagesArray = [
		{
			image: wallArt01,
			caption: 'Somewhere in South-East London (on my way to the train to the Portsmouth ferry)',
			filename: '2024-05-02-125625.jpg'
		},
		{
			image: wallArt02,
			caption: 'South-East London',
			filename: '2024-05-02-125643.jpg'
		},
		{
			image: wallArt03,
			caption: 'Oviedo',
			filename: '2024-05-05-161813.jpg'
		},
		{
			image: wallArt04,
			caption: 'The Camino Primitivo starts in Oviedo',
			filename: '2024-05-05-165729.jpg'
		},
		{
			image: wallArt05,
			caption: 'By the train station in Villamanin (between Pola de Lena and Le&oacute;n).',
			filename: '2024-05-12-133951.jpg'
		},
		{
			image: wallArt06,
			caption: 'A bike shop on the outskirts of Le&oacute;n',
			filename: '2024-05-12-180010.jpg'
		},
		{
			image: wallArt07,
			caption: 'Another bike shop on the outskirts of Le&oacute;n',
			filename: '2024-05-12-180351.jpg'
		},
		{
			image: wallArt08,
			caption: 'Along the Camino Franc&eacute;s, west of Le&oacute;n',
			filename: '2024-05-16-151818.jpg'
		},
		{
			image: wallArt09,
			caption: 'Along the Camino Franc&eacute;s, west of Le&oacute;n',
			filename: '2024-05-16-151832.jpg'
		}
	];
</script>

<div class="container">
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
				{#if img.filename}
					<span class="filename">({img.filename})</span>
				{/if}
			</div>
		{/each}
	</main>
</div>

<ImageModal bind:this={imageModal} {imagesArray} {title} />

<style>
	/* .container {
		font-family: text;
	} */

	.thumbnail {
		min-width: 200px;
		text-align: center;
		width: 15vw;

		enhanced\:img {
			border: 1px solid black;
			box-shadow: 0 0 0.5em 0.15em grey;
			height: auto;

			width: 100%;
		}
	}

	.thumbnail-button {
		width: 100%;
		padding: 0;
		border: 0;
		background: transparent;
		cursor: zoom-in;
	}
</style>
