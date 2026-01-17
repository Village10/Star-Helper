import Typography from '@mui/material/Typography'
import { Autocomplete, CircularProgress, TextField } from '@mui/material'
import Stack from '@mui/material/Stack'
import { getDoc, doc } from 'firebase/firestore'

import { db } from '../../util/firebase'
import toStorable from '../../util/toStorable'
import storage from '../../util/storage'
import {Dispatch, ReactNode, SetStateAction, useEffect, useState} from 'react'
import generateLayout from "./generateLayout";

interface LayoutProps {}

export default function Layouts({}: LayoutProps) {

	const [layout, setLayout] = useState<ReactNode>()
	console.log(layout)

	useEffect(() => {
		async function fetchRecipes() {
			try {
				const response = await fetch(import.meta.env.BASE_URL + 'info/recipes.json')
				if (response.ok) {
					const recipes = await response.json();
					setLayout(generateLayout('Stabilizer', recipes))
				}
			} catch {
				console.warn('Failed to fetch recipes');
			}
		}

		fetchRecipes()
	}, [])

	return (
		<>
			<Typography
				variant='h1'
				align='center'
				style={{ marginBottom: 20 }}
			>
				Layouts
			</Typography>
			{layout}
		</>
	)
}