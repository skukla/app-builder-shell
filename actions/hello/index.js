async function main(params) {
    return {
        statusCode: 200,
        body: {
            message:
                'Hello from your App Builder shell. Open this project with your AI ' +
                'assistant and describe the integration you want to build — see AGENTS.md.',
        },
    };
}

exports.main = main;
