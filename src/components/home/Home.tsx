import Typography from '@mui/material/Typography'
import { Autocomplete, CircularProgress, TextField } from '@mui/material'
import Stack from '@mui/material/Stack'
import { getDoc, doc } from 'firebase/firestore'

import { db } from '../../util/firebase'
import toStorable from '../../util/toStorable'
import storage from '../../util/storage'
import {Dispatch, SetStateAction, useEffect, useState} from 'react'

interface HomeProps {}

export default function Home({}: HomeProps) {
	return (
		<>
			<Typography
				variant='h1'
				align='center'
				style={{ marginBottom: 20 }}
			>
				Star Helper
			</Typography>
		</>
	)
}