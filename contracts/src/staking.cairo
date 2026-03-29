use starknet::ContractAddress;

#[starknet::contract]
mod Staking {
    use starknet::{ContractAddress, get_caller_address, get_block_timestamp};

    #[storage]
    struct Storage {
        staked_amount: LegacyMap<ContractAddress, u256>,
        stake_timestamp: LegacyMap<ContractAddress, u64>,
        total_staked: u256,
        apy: u256,
    }

    #[event]
    #[derive(Drop, starknet::Event)]
    enum Event {
        Staked: Staked,
        Unstaked: Unstaked,
        YieldClaimed: YieldClaimed,
    }

    #[derive(Drop, starknet::Event)]
    struct Staked {
        user: ContractAddress,
        amount: u256,
    }

    #[derive(Drop, starknet::Event)]
    struct Unstaked {
        user: ContractAddress,
        amount: u256,
    }

    #[derive(Drop, starknet::Event)]
    struct YieldClaimed {
        user: ContractAddress,
        yield_amount: u256,
    }

    #[constructor]
    fn constructor(ref self: ContractState) {
        self.apy.write(1000); // 10% APY (in basis points)
    }

    #[external(v0)]
    fn stake(ref self: ContractState, amount: u256) {
        let user = get_caller_address();
        let current_stake = self.staked_amount.read(user);
        self.staked_amount.write(user, current_stake + amount);
        self.stake_timestamp.write(user, get_block_timestamp());
        self.total_staked.write(self.total_staked.read() + amount);
        self.emit(Staked { user, amount });
    }

    #[external(v0)]
    fn unstake(ref self: ContractState, amount: u256) {
        let user = get_caller_address();
        let current_stake = self.staked_amount.read(user);
        assert(current_stake >= amount, 'Insufficient stake');
        self.staked_amount.write(user, current_stake - amount);
        self.total_staked.write(self.total_staked.read() - amount);
        self.emit(Unstaked { user, amount });
    }

    #[external(v0)]
    fn get_staked_amount(self: @ContractState, user: ContractAddress) -> u256 {
        self.staked_amount.read(user)
    }

    #[external(v0)]
    fn get_total_staked(self: @ContractState) -> u256 {
        self.total_staked.read()
    }
}