type SectionTitleProps = {
	index: string
	label: string
	title: string
	titleId?: string
	note?: string
}

function SectionTitle({
	index,
	label,
	title,
	titleId,
	note,
}: SectionTitleProps) {
	const [first, ...rest] = title.split(' ')

	return (
		<div className="section-heading" data-reveal="up">
			<div>
				<span className="section-kicker">
					{index} / {label}
				</span>
				<h2 className="section-title" id={titleId}>
					{first} {rest.join(' ')}
				</h2>
			</div>
			{note ? <p className="section-note">{note}</p> : null}
		</div>
	)
}

export default SectionTitle
