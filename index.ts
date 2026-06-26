const NODE_AND_SCRIPT_ARG_COUNT = 2;

function getPositionalArgs(args: string[]) {
    return args.slice(NODE_AND_SCRIPT_ARG_COUNT);
}

function main() {
    const [command, ...args] = getPositionalArgs(process.argv);

    console.log(command, args);
}

main();