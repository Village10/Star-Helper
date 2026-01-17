import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { ReactNode } from "react";
import {Divider} from "@mui/material";

type ProductType = {
    machine: string;
    amount: number;
    time: number;
    recipe: string[];
};

// Define an index signature for recipes to allow string lookups
type RecipesType = {
    [key: string]: ProductType;
};

const HorizontalDivider = (props: {width: string}) =>
    <Divider
        sx={{
            backgroundColor: 'white',
            height: '1px',
            width: props.width,
            alignSelf: 'center',
            borderBottomWidth: '2px'
        }}
    />

const VerticalDivider = () =>
    <Divider
        orientation='vertical'
        sx={{
            backgroundColor: 'white',
            height: '10px',
            width: '2px',
            borderRightWidth: '2px',
            alignSelf: 'center'
        }}
    />

export default function generateLayout(product: string, recipes: RecipesType): ReactNode {
    const productInfo = recipes[product];

    const content = (
        <Stack
            alignItems='center'
        >
            <Box border={2} borderColor='orange' padding='3px' key={product}>
                {productInfo.machine}
            </Box>
            <VerticalDivider/>
            <Box border={2} borderColor='orange' padding='3px' key={product}>
                {product}
            </Box>
            <VerticalDivider/>
        </Stack>
    );

    if (productInfo.recipe && productInfo.recipe.length > 0) {
        const newLayout = productInfo.recipe.map((ingredient) => generateLayout(ingredient, recipes)
        )
        return (
            <Stack
                key={`${product}-stack`}
            >
                <Box sx={{ pl: -2 }}>
                    <Stack
                        direction='row'
                        spacing={2}
                    >
                        {newLayout}
                    </Stack>
                </Box>
                {newLayout.length > 1 ?
                    <>
                        <HorizontalDivider
                            width='80%'
                        />
                        <VerticalDivider/>
                    </>
                    : null
                }

                {content}
            </Stack>
        );
    }

    return content;
}
