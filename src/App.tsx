import { alpha, Theme, useTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import useMediaQuery from '@mui/material/useMediaQuery'

import AppNavbar from './components/navigation/AppNavbar'
import Header from './components/navigation/Header'
import Wiki from './components/wiki/Wiki'
import Settings from './components/settings/Settings'
import About from './components/about/About'
import SideMenu from './components/navigation/SideMenu'
import AppTheme from './shared-theme/AppTheme'
import getWikiData from './util/getWikiData'
import {useEffect, useState} from "react";
import Home from "./components/home/Home";
import Layouts from "./components/layouts/Layouts";

export default function App(props: any) {

	if (!localStorage.getItem('mui-mode')) {
		localStorage.setItem('mui-mode', 'dark')
	}

	const [search, setSearch] = useState<string>('')
	const [tab, setTab] = useState<string>('Home')

	const theme = useTheme()
	const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'))

	useEffect(() => {
		if (tab.startsWith('Update')) {
			setTab(tab.slice(6) as keyof typeof tabs)
		}
	}, [tab])

	const tabs = {
		Home,
		Layouts,
		Wiki,
		Settings,
		About
	}

	const SelectedTab = tabs[tab]

	return (
		<AppTheme
			{...props}
		>
			<CssBaseline
				enableColorScheme
			/>
			<Box
				sx={{ display: 'flex' }}
			>
				<AppNavbar
					setTab={setTab}
					tab={tab}
				/>
				<SideMenu
					setTab={setTab}
					tab={tab}
				/>
				<Box
					component='main'
					sx={(theme: Theme & {
						vars?: {
							palette: {
								background: {
									defaultChannel: string;
								};
							};
						};}) => ({
						flexGrow: 1,
						backgroundColor: theme.vars
							? `rgba(${theme.vars.palette.background.defaultChannel} / 1)`
							: alpha(theme.palette.background.default, 1),
						overflow: 'auto'
					})}
				>
					<Stack
						spacing={2}
						sx={{
							alignItems: 'center',
							mx: 3,
							pb: 5,
							mt: { xs: 16, md: 0 }
						}}
					>
						{isSmallScreen ? null : <Header
							tab={tab}
						/>}
						{SelectedTab && <SelectedTab
							{...{
								search,
								setSearch,
								setTab
							} as any}
						/>}
					</Stack>
				</Box>
			</Box>
		</AppTheme>
	)
}
