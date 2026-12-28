import React from 'react';
import { useTranslation } from 'react-i18next';

export function ProjectFrameFallback({ title, accent, frameIndex, totalFrames }) {
	const { t } = useTranslation();
	const variant = frameIndex % 4;

	return (
		<div className='pf-fallback' style={{ '--fb-accent': accent }}>
			<style>{css}</style>

			<div className='pf-fallback__chrome'>
				<span />
				<span />
				<span />
				<em className='pf-fallback__label'>
					{t('project.frame')} {String(frameIndex + 1).padStart(2, '0')}/
					{String(totalFrames).padStart(2, '0')}
				</em>
			</div>

			<div className='pf-fallback__canvas'>
				{variant === 0 && (
					<>
						<div className='pf-fb-hero' />
						<div className='pf-fb-row'>
							<div className='pf-fb-box' />
							<div className='pf-fb-box' />
						</div>
					</>
				)}
				{variant === 1 && (
					<div className='pf-fb-split'>
						<div className='pf-fb-box pf-fb-box--tall' />
						<div className='pf-fb-col'>
							<div className='pf-fb-line' />
							<div className='pf-fb-line pf-fb-line--short' />
							<div className='pf-fb-box' />
						</div>
					</div>
				)}
				{variant === 2 && (
					<div className='pf-fb-grid'>
						<div className='pf-fb-box' />
						<div className='pf-fb-box' />
						<div className='pf-fb-box' />
						<div className='pf-fb-box' />
					</div>
				)}
				{variant === 3 && (
					<div className='pf-fb-center'>
						<div className='pf-fb-circle' />
						<div className='pf-fb-line pf-fb-line--short' />
					</div>
				)}
				<span className='pf-fallback__title'>{title}</span>
			</div>
		</div>
	);
}

const css = `
.pf-fallback {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background: linear-gradient(155deg, #F6F5F0 0%, color-mix(in srgb, var(--fb-accent) 42%, #F6F5F0) 100%);
  padding: 12px;
  box-sizing: border-box;
}
.pf-fallback__chrome {
  display: flex;
  align-items: center;
  gap: 5px;
  padding-bottom: 10px;
  border-bottom: 1px dashed rgba(17, 17, 17, 0.25);
}
.pf-fallback__chrome span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  border: 1px solid #111111;
  background: #FFFFFF;
}
.pf-fallback__label {
  margin-left: auto;
  margin-right: 52px;
  font-style: normal;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  opacity: 0.55;
}
.pf-fallback__canvas {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
  padding-top: 12px;
}
.pf-fb-hero {
  height: 44%;
  border: 1.5px solid #111111;
  background: var(--fb-accent);
  opacity: 0.78;
}
.pf-fb-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  height: 36%;
}
.pf-fb-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  height: 82%;
}
.pf-fb-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.pf-fb-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 8px;
  height: 84%;
}
.pf-fb-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: 84%;
}
.pf-fb-box {
  flex: 1;
  border: 1.5px solid #111111;
  background: rgba(255, 255, 255, 0.72);
}
.pf-fb-box--tall {
  height: 100%;
  background: color-mix(in srgb, var(--fb-accent) 65%, #FFFFFF);
}
.pf-fb-line {
  height: 10px;
  width: 100%;
  background: #111111;
  opacity: 0.8;
}
.pf-fb-line--short {
  width: 58%;
}
.pf-fb-circle {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 2px solid #111111;
  background: var(--fb-accent);
}
.pf-fallback__title {
  position: absolute;
  left: 10px;
  bottom: 22px;
  padding: 2px 6px;
  background: #FFFEFA;
  border: 1px solid #111111;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
`;
