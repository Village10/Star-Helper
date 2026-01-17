import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'

import ConfirmationSettings from './sections/ConfirmationSettings'

interface SettingsProps {}

export default function Settings({}: SettingsProps) {

	return (
		<Box
			sx={{ width: '100%' }}
		>
			<Typography
				variant='h1'
				align='center'
				style={{ marginBottom: 20 }}
			>
				Settings
			</Typography>
			<Grid
				container
				rowSpacing={5}
				columnSpacing={2}
			>
				<ConfirmationSettings />
			</Grid>
		</Box>
	)
}