import Typography from '@mui/material/Typography'
import { Autocomplete, CircularProgress, TextField } from '@mui/material'
import Stack from '@mui/material/Stack'
import { getDoc, doc } from 'firebase/firestore'

import { db } from '../../util/firebase'
import toStorable from '../../util/toStorable'
import storage from '../../util/storage'
import {Dispatch, SetStateAction, useEffect, useState} from 'react'

interface SearchProps {
    search: string,
    setSearch: Dispatch<SetStateAction<string>>,
    wikiData: { name: string, tags: string[] }[] | null
}

export default function Wiki({search, setSearch}: SearchProps) {

	const [searchResult, setSearchResult] = useState<string |null>(null)

	useEffect(() => {
		if (search) {
			executeSearch(search)
			setSearch('')
		}
	}, [])

	function executeSearch(newValue: string) {}

	return (
		<>
			<Typography
				variant='h1'
				align='center'
				style={{ marginBottom: 20 }}
			>
				Wiki
			</Typography>
			<Stack
				spacing={2}
				sx={{ width: '75%' }}
			>
				<Autocomplete
					id='search-bar'
					value={search}
					freeSolo
					onChange={(_event, newValue) => {
						if (newValue) {
							document.getElementById('wiki-bar')?.blur()
							executeSearch(newValue)
						}
					}}
					autoFocus
					options={['Coming Soon!']}
					renderInput={(params) =>
						<TextField
							{...params}
							label='Search Wiki...'
							slotProps={{
								input: {
									...params.InputProps,
									endAdornment: (
										<>
											{/*{false ? <CircularProgress*/}
											{/*	color='inherit'*/}
											{/*	size={20}*/}
											{/*/> : null}*/}
											{params.InputProps?.endAdornment}
										</>
									)
								}
							}}
						/>}
				/>
			</Stack>
			<div
				className='custom-style'
				dangerouslySetInnerHTML={{ __html: searchResult ?? '' }}
				style={{ width: '75%' }}
			/>
		</>
	)
}